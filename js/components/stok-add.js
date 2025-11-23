Vue.component("stok-add", {
    template: "#tpl-stok-add",

    data() {
        return {
            kategoriList: this.$root.kategoriList,
            upbjjList: this.$root.upbjjList,

            form: {
                kode: "",
                judul: "",
                kategori: "",
                upbjj: "",
                lokasiRak: "",
                harga: 0,
                qty: 0,
                safety: 0,
                catatanHTML: ""
            }
        };
    },

    methods: {
        async save() {
            await ApiService.addStock(this.form);
            this.$root.stokList.push({ ...this.form });
            alert("Data stok berhasil ditambah!");
            this.$root.setTab("stok");
        }
    }
});
