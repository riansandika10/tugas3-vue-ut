Vue.component("stok-edit", {
    template: "#tpl-stok-edit",

    data() {
        return {
            kategoriList: this.$root.kategoriList,
            upbjjList: this.$root.upbjjList,
            form: {}
        };
    },

    created() {
        const kode = this.$root.editKode;

        const item = this.$root.stokList.find(s => s.kode === kode);

        if (!item) {
            alert("Data tidak ditemukan!");
            this.$root.setTab("stok");
            return;
        }

        this.form = { ...item }; // clone
    },

    methods: {
        async save() {
            await ApiService.updateStock(this.form);

            const idx = this.$root.stokList.findIndex(s => s.kode === this.form.kode);
            if (idx !== -1) {
                this.$root.stokList.splice(idx, 1, { ...this.form });
            }

            alert("Perubahan disimpan (sementara).");
            this.$root.setTab("stok");
        }
    }
});
