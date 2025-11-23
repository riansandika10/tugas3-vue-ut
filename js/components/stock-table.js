Vue.component("ba-stock-table", {
    template: "#tpl-stock",

    data() {
        return {
            filterUPBJJ: "",
            filterKategori: "",
            filterMenipis: false,
            filterKosong: false
        };
    },

    computed: {
        stokList() { return this.$root.stokList; },
        upbjjList() { return this.$root.upbjjList; },
        kategoriList() { return this.$root.kategoriList; },

        filteredStok() {
            return this.stokList.filter(item => {
                let ok = true;

                if (this.filterUPBJJ && item.upbjj !== this.filterUPBJJ) ok = false;
                if (this.filterKategori && item.kategori !== this.filterKategori) ok = false;
                if (this.filterMenipis && item.qty >= item.safety) ok = false;
                if (this.filterKosong && item.qty !== 0) ok = false;

                return ok;
            });
        }
    },

    methods: {
        resetFilter() {
            this.filterUPBJJ = "";
            this.filterKategori = "";
            this.filterMenipis = false;
            this.filterKosong = false;
        },

        openAddForm() {
            this.$root.setTab("stok-add");
        },

        openEditForm(item) {
            this.$root.editKode = item.kode;
            this.$root.setTab("stok-edit");
        },

        confirmDelete(item) {
            if (confirm(`Yakin ingin menghapus ${item.kode}?`)) {
                this.deleteData(item);
            }
        },

        deleteData(item) {
            const idx = this.stokList.findIndex(x => x.kode === item.kode);
            if (idx !== -1) {
                this.stokList.splice(idx, 1);
                ApiService.updateStockList(this.stokList); // jika ingin save
            }
        }
    }
});
