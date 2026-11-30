function proses(){
    let nama = document.getElementById("nama").value;
    let nilai = Number(document.getElementById("nilai").value);

    let status;

    if (nilai >= 75){
        status = "Lulus";
    }else {
        status = "Tidak Lulus";
    }

    document.getElementById("hasil").innerHTML = 
        "Nama: " + nama + "<br>" +
        "Nilai: " + nilai + "<br>" +
        "Status: " + status;
}