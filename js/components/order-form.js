Vue.component("order-form", {
    template: "#order-form-template",

    data() {
        return {
            isEdit: false,

            form: {
                kode: "",
                judul: "",
                kategori: "",
                upbjj: "",
                lokasiRak: "",
                harga: null,
                qty: null,
                safety: null,
                catatanHTML: ""
            },

            upbjjList: [],
            kategoriList: []
        };
    },

    created() {
        // CEK apakah sedang edit
        if (this.$root.stokEdit) {
            this.isEdit = true;
            this.form = JSON.parse(JSON.stringify(this.$root.stokEdit));
        }
    },

    mounted() {
        // load data global dari root
        this.upbjjList = this.$root.upbjjList;
        this.kategoriList = this.$root.kategoriList;
    },

    methods: {
        validate() {
            if (!this.form.kode || !this.form.judul) {
                alert("Kode dan Judul wajib diisi.");
                return false;
            }
            if (!this.form.kategori || !this.form.upbjj) {
                alert("Kategori dan UPBJJ wajib dipilih.");
                return false;
            }
            if (this.form.harga <= 0 || this.form.qty < 0 || this.form.safety < 0) {
                alert("Harga, Qty, dan Safety harus lebih dari 0.");
                return false;
            }
            return true;
        },

        submitForm() {
            if (!this.validate()) return;

            if (this.isEdit) {
                // MODE EDIT
                const idx = this.$root.stokList.findIndex(i => i.kode === this.form.kode);
                if (idx !== -1) {
                    this.$root.stokList.splice(idx, 1, JSON.parse(JSON.stringify(this.form)));
                }
                alert("Data berhasil diperbarui.");
            } else {
                // MODE TAMBAH
                const exists = this.$root.stokList.some(i => i.kode === this.form.kode);
                if (exists) {
                    alert("Kode sudah dipakai.");
                    return;
                }

                this.$root.stokList.push(JSON.parse(JSON.stringify(this.form)));
                alert("Data berhasil ditambahkan.");
            }

            // reset dan kembali
            this.$root.stokEdit = null;
            this.$root.tab = "stok";
        },

        batal() {
            this.$root.stokEdit = null;
            this.$root.tab = "stok";
        }
    }
});
