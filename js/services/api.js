const ApiService = {

    async load() {
        try {
            const response = await fetch("./data/dataBahanAjar.json");

            if (!response.ok) {
                throw new Error(`Gagal memuat data: ${response.status}`);
            }

            const data = await response.json();
            return JSON.parse(JSON.stringify(data)); // deep copy

        } catch (error) {
            console.error("Error saat load data JSON:", error);
            return null;
        }
    },

    async addStock(newItem) {
        const db = await this.load();
        db.stok.push(newItem);
        return db.stok; // return saja tanpa save
    },

    async updateStock(updatedItem) {
        const db = await this.load();

        const index = db.stok.findIndex(s => s.kode === updatedItem.kode);

        if (index !== -1) {
            db.stok[index] = updatedItem;
        }

        return db.stok;
    },

    async deleteStock(kode) {
        const db = await this.load();
        db.stok = db.stok.filter(s => s.kode !== kode);
        return db.stok;
    }
};
