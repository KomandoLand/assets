$(function() {
    /* source: https://gist.github.com/mrgcohen/5062352 */
    window.query_cache = {};
    $(".no_rm").typeahead(null, {
        source: function(query,process) {
            /* if in cache use cached value, if don't wanto use cache remove this if statement */
            if(query_cache[query]){
                process(query_cache[query]);
                return;
            }

            if( typeof searching != "undefined") {
                clearTimeout(searching);
                process([]);
            }

            searching = setTimeout(function() {
                $.ajax({
                    url: base_url + 'masterdata/pasien/typeahead',
                    dataType: "json",
                    type: "POST",
                    data: {
                        max_rows: 15,
                        q:query
                    },
                    success: function(data) {
                        var return_list = [], i = data.length;
                        while (i--) {
                            return_list[i] = {
                                id: data[i].id_pasien,
                                value: data[i].nomor_rm + " - " + data[i].nama_pasien,
                                no_rm: data[i].nomor_rm,
                                nama: data[i].nama_pasien,
                            };
                        }
                        return process(return_list);
                    },
                });
            }, 200); /* 300 ms */
        },
        onselect: function(obj) { console.log(obj)
            /* $(".no_rms").val(obj.no_rm); */
            /* window.location.href = base_url + 'masterdata/pasien/cari' + obj.no_rm; // cek di routes.php */
            /*$('[name="general_search"]').val(obj.nama);*/
        },
        items: 15,
    });

    /* custome: https://jsfiddle.net/koala_dev/NmSDV/3/ */
    $("#cari_dokter").typeahead(null, {
        source: function(typeahead) {
            $.ajax({
                url: base_url + 'masterdata/dokter/typeahead',
                dataType: "json",
                type: "POST",
                data: {
                    max_rows: 15,
                    q: $('#cari_dokter').val(),
                },
                success: function(data) { console.log('data dokter')
                    /* var return_list = [], */
                    /*     i = data.length; */
                    /* while (i--) { */
                    /*     return_list[i] = { */
                    /*         id: data[i].id, */
                    /*         value: data[i].no_rm + " - " + data[i].nama, */
                    /*         no_rm: data[i].no_rm, */
                    /*         nama: data[i].nama, */
                    /*         tanggal_lahir: data[i].tanggal_lahir, */
                    /*     }; */
                    /* } */
                    /* typeahead.process(return_list); */
                },
            });
        },
        onselect: function(obj) {
            $("#kode_dokter").val(obj.no_rm);
            window.location.href = base_url + 'masterdata/pasien/dokter' + obj.no_rm; /* cek di routes.php */
        },
        items: 15,
    });
});

!(function($) {
    "use strict";
    var MainApp = function() {};

    MainApp.prototype.initLoader = function() {
        /* Preloader */
        $(window).on("load", function() {
            $("#status").fadeOut();
            $("#preloader").delay(250).fadeOut("slow");
        });
    };
    (MainApp.prototype.init = function() {
        this.initLoader();
    }),
    /*init*/
    ($.MainApp = new MainApp()),
    ($.MainApp.Constructor = MainApp);
})(window.jQuery),
/*initializing*/
(function($) {
    "use strict";
    $.MainApp.init();
})(window.jQuery);