/**
 * Prajurit Riwayat - Create popup + AJAX
 * Author: topidesta (2026)
 *
 * Trigger: tombol dengan class .btn-tambah-riwayat + atribut data-riwayat-type="<jenis>"
 * Endpoint (auto-routing CI4):
 *   GET  /prajurit/ajaxGetFormData/<jenis>   -> { status, html }
 *   POST /prajurit/ajaxStoreRiwayat/<jenis>  -> { status, message, errors? }
 *
 * CSRF di-handle otomatis via ajaxPrefilter di header.php.
 */
$(function () {

  var LABEL = {
    'bahasa':             'Riwayat Bahasa',
    'jabatan':            'Riwayat Jabatan',
    'keluarga':           'Riwayat Keluarga',
    'operasi':            'Riwayat Operasi',
    'pangkat':            'Riwayat Pangkat',
    'pendidikan-umum':    'Riwayat Pendidikan Umum',
    'pendidikan-militer': 'Riwayat Pendidikan Militer',
    'tahorneg':           'Riwayat Tahorneg',
    'tugas':              'Riwayat Tugas Luar Negeri',
    'kaporlap':           'Riwayat Kaporlap'
  };

  function getBaseUrl() {
    // Sudah global (didefinisikan di header.php via view())
    return (typeof base_url !== 'undefined' && base_url) ? base_url : (window.location.origin + '/');
  }

  function getNrp() {
    var $c = $('#prajurit-riwayat');
    return $c.length ? ($c.data('nrp') || '') : '';
  }

  function notify(icon, title, text) {
    if (window.Swal) {
      Swal.fire({ icon: icon, title: title, text: text || '', timer: icon === 'success' ? 1800 : undefined, showConfirmButton: icon !== 'success' });
    } else {
      alert((title || '') + (text ? '\n' + text : ''));
    }
  }

  function reloadTab(jenis) {
    // Karena tabel statis (bukan DataTables), reload halaman detail
    // agar server render ulang data yang baru dimasukkan.
    // ponytail: reload penuh. skipped: partial AJAX reload tbody, add when ada endpoint listRiwayat.
    window.location.reload();
  }

  $(document).on('click', '.btn-tambah-riwayat', function (e) {
    e.preventDefault();

    var jenis = $(this).data('riwayat-type');
    if (!jenis || !LABEL[jenis]) {
      notify('error', 'Jenis riwayat tidak dikenal');
      return;
    }

    var nrp = getNrp();
    if (!nrp) {
      notify('warning', 'NRP tidak tersedia', 'Buka halaman detail prajurit terlebih dahulu.');
      return;
    }

    var url = getBaseUrl() + 'prajurit/ajaxGetFormData/' + encodeURIComponent(jenis);

    $.get(url, function (resp) {
      if (!resp || resp.status !== 'ok') {
        notify('error', 'Gagal memuat form', (resp && resp.message) || '');
        return;
      }

      var dialog = bootbox.dialog({
        title:   '<i class="fas fa-plus me-2"></i> Tambah ' + LABEL[jenis],
        message: '<form id="form-riwayat-' + jenis + '" novalidate>' + resp.html + '</form>',
        size:    'large',
        buttons: {
          cancel: {
            label:     '<i class="fas fa-times me-1"></i> Batal',
            className: 'btn-secondary'
          },
          save: {
            label:     '<i class="fas fa-save me-1"></i> Simpan',
            className: 'btn-primary',
            callback: function () {
              var $form = $('#form-riwayat-' + jenis);
              if (!$form[0].checkValidity()) {
                $form[0].reportValidity();
                return false;
              }
              submitForm(jenis, $form, dialog);
              return false; // biarkan submitForm yang menutup
            }
          }
        }
      });
    }, 'json').fail(function (xhr) {
      notify('error', 'Gagal memuat form', xhr.status + ' ' + xhr.statusText);
    });
  });

  function submitForm(jenis, $form, dialog) {
    var url = getBaseUrl() + 'prajurit/ajaxStoreRiwayat/' + encodeURIComponent(jenis);
    var data = $form.serializeArray();
    data.push({ name: 'nrp', value: getNrp() });

    var $btnSave = dialog.find('.btn-primary').prop('disabled', true).html('<i class="fas fa-spinner fa-spin me-1"></i> Menyimpan...');

    $.post(url, data, function (resp) {
      if (resp && resp.status === 'ok') {
        dialog.modal('hide');
        notify('success', 'Berhasil', resp.message || 'Data tersimpan');
        setTimeout(function () { reloadTab(jenis); }, 1200);
      } else {
        var msg = (resp && resp.message) ? resp.message : 'Gagal menyimpan';
        if (resp && resp.errors) {
          msg += '\n' + Object.values(resp.errors).join('\n');
        }
        notify('error', 'Validasi gagal', msg);
        $btnSave.prop('disabled', false).html('<i class="fas fa-save me-1"></i> Simpan');
      }
    }, 'json').fail(function (xhr) {
      notify('error', 'Error server', xhr.status + ' ' + xhr.statusText);
      $btnSave.prop('disabled', false).html('<i class="fas fa-save me-1"></i> Simpan');
    });
  }
});
