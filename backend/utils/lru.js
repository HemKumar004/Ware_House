import LRU from "../models/lru.js";
import Item from "../models/item.js";

class LRUService {

    async init() {
        let doc = await LRU.findOne();
        if (!doc) {
            doc = await LRU.create({ list: [], limit: 5 });
        }

        this.doc = doc;

        await this.cleanInvalidItems();
    }

    async cleanInvalidItems() {
        const validList = [];

        for (const id of this.doc.list) {
            const exists = await Item.exists({ itemId: id });

            if (exists) {
                validList.push(id);
            }
        }

        if (validList.length !== this.doc.list.length) {
            this.doc.list = validList;
            await this.doc.save();
        }
    }

    async use(itemId) {
        await this.cleanInvalidItems();

        const { list, limit } = this.doc;

        const index = list.indexOf(itemId);

        if (index !== -1) {
            list.splice(index, 1);
        }

        list.push(itemId);

        let evicted = null;

        if (list.length > limit) {
            evicted = list.shift();
        }

        await this.doc.save();

        return evicted;
    }

    async getItems() {
        await this.cleanInvalidItems();

        const lruIds = this.doc.list;

        const items = await Item.find({ itemId: { $in: lruIds } });

        const ordered = lruIds
            .map(id => items.find(it => it.itemId === id))
            .filter(Boolean);

        return ordered;
    }

    async reset() {
        this.doc.list = [];
        await this.doc.save();
    }
}

export default new LRUService();
