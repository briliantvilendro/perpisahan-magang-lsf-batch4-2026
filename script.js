
    /* ========= ISI FOTO DI SINI =========
       Taruh foto di folder "foto" (satu folder dengan file HTML ini),
       lalu tulis: foto:"foto/cynthia.jpg"
       "pesan" boleh diisi pesan khusus untuk orang tersebut. */
    const ANGGOTA = [
      { nama: "Cynthia Eka Anggraeni", foto: "img/anggota/foto-01.webp", pesan: "Cynthia, saya selalu melihat kamu sebagai orang yang punya ambisi, kemampuan, dan kesungguhan dalam melakukan sesuatu. Kemampuanmu dalam merangkai kata juga menjadi salah satu hal yang mengesankan. Namun, di balik semua ambisi dan kesibukanmu, saya juga melihat kepedulianmu terhadap teman-teman. Semoga kamu tidak pernah kehilangan semangat untuk mengejar apa yang kamu impikan, dan semoga di tengah perjalanan mengejar kesuksesan, kamu tetap menemukan banyak orang baik yang menemanimu." },
      { nama: "Aabid Ahmad Zubaid", foto: "img/anggota/foto-02.webp", pesan: "Aabid, saya melihat kamu sebagai pribadi yang cerdas dan punya kepedulian besar terhadap orang-orang di sekitarmu. Menurut saya, menjadi pintar adalah hal yang baik, tetapi menggunakan kemampuan itu untuk peduli dan membantu orang lain adalah sesuatu yang jauh lebih berharga. Terima kasih sudah menjadi bagian dari perjalanan ini dan sudah menunjukkan bahwa kepintaran juga bisa berjalan bersama ketulusan. Semoga segala hal baik yang kamu lakukan membawa kamu menuju masa depan yang luar biasa." },
      { nama: "Vellyandra Dwihana Adrianto", foto: "img/anggota/foto-03.webp", pesan: "Velly, salah satu hal yang akan selalu saya ingat dari kamu adalah cara kamu berpikir dan merespons banyak hal dengan positif. Kamu punya pemikiran yang cerdas, tetapi juga punya cara tersendiri untuk membuat suasana menjadi lebih menyenangkan. Terima kasih sudah menjadi salah satu orang yang membawa energi baik di antara kita. Semoga ke depannya kamu selalu dikelilingi hal-hal baik, karena orang sebaik dan sepositif kamu pantas mendapatkan banyak kebahagiaan." },
      { nama: "Muhammad Nauval Firdaus", foto: "img/anggota/foto-04.webp", pesan: "Firdaus, terima kasih sudah menjadi orang yang bisa diandalkan dan sering membantu ketika dibutuhkan. Saya juga salut karena kamu bukan hanya memahami pekerjaan, tetapi punya banyak pengetahuan dan kemampuan di luar hal-hal yang kita kerjakan bersama. Ada banyak hal yang bisa dipelajari dari orang seperti kamu. Semoga semua kemampuan dan kebaikanmu menjadi jalan menuju banyak kesempatan besar ke depannya." },
      { nama: "Asi Dewiana Sandra Putri", foto: "img/anggota/foto-05.webp", pesan: "Asi, saya rasa tidak semua orang punya kemampuan untuk membuat orang lain tertawa hanya dengan hal-hal random yang terkadang bahkan tidak masuk akal. Tapi kamu punya kemampuan itu. Asbun, spontan, dan selalu punya bahan untuk membuat suasana jadi ramai. Terima kasih sudah memberikan banyak tawa dalam perjalanan ini. Jangan berubah, karena dunia selalu membutuhkan orang-orang yang bisa membuat hari orang lain sedikit lebih menyenangkan." },
      { nama: "Elsa Alia Safinka", foto: "img/anggota/foto-06.webp", pesan: "Elsa, mungkin kita tidak selalu banyak berbicara atau menghabiskan waktu dengan obrolan panjang, tetapi saya percaya bahwa kepedulian tidak selalu harus ditunjukkan melalui banyak kata. Ada kebaikan dari caramu memperhatikan orang-orang di sekitarmu. Terima kasih sudah menjadi bagian dari perjalanan ini. Semoga ke depannya kamu selalu menemukan lingkungan yang bisa menghargai ketulusan dan kebaikanmu." },
      { nama: "Devi Risma Amalia", foto: "img/anggota/foto-07.webp", pesan: "Devi, terima kasih karena pernah menjadi salah satu orang yang bisa saya percaya untuk menyimpan cerita. Bagi saya, kepercayaan bukan sesuatu yang sederhana, dan saya menghargai bagaimana kamu bisa menjadi tempat untuk berbagi tanpa harus selalu menghakimi. Saya juga suka bagaimana kamu bisa menempatkan diri, kapan harus bercanda dan kapan harus serius. Mungkin tidak semua cerita sempat saya sampaikan, tetapi saya harap kamu tahu bahwa kehadiranmu sangat berarti bagi saya." },
      { nama: "Adiba Syaidatun Nisa", foto: "img/anggota/foto-08.webp", pesan: "Adiba, terima kasih sudah membawa keceriaan dan suasana menyenangkan selama kita bersama. Ada orang-orang yang kehadirannya mungkin tidak selalu disadari, tetapi ketika mereka tidak ada, suasana terasa berbeda. Saya harap kamu tetap menjadi pribadi yang ceria dan tidak kehilangan senyum yang selama ini menjadi bagian dari dirimu. Semoga kebahagiaan selalu menemukan jalannya untuk datang kepadamu." },
      { nama: "Ikhda Nisrina Nabila", foto: "img/anggota/foto-09.webp", pesan: "Ikhda, si bocil funky yang selalu punya cara random untuk membuat suasana jadi hidup. Entah bagaimana, hal-hal sederhana yang kamu lakukan sering kali berhasil mengundang tawa dan mencairkan suasana. Mungkin nanti kita akan merindukan hal-hal random yang dulu terasa biasa saja. Terima kasih sudah menjadi warna tersendiri dalam perjalanan ini. Jangan pernah kehilangan sisi unik dan menyenangkanmu." },
      { nama: "Haliyah Salimah", foto: "img/anggota/foto-10.webp", pesan: "Haliyah, terima kasih sudah menjadi orang yang selalu memperhatikan banyak hal, bahkan hal-hal kecil yang mungkin sering luput dari perhatian orang lain. Saya melihat kamu sebagai pribadi yang detail, peduli, dan punya kebaikan yang tulus terhadap sesama. Orang seperti kamu mungkin tidak selalu menyadari betapa berharganya kehadirannya bagi orang lain. Semoga kebaikan yang selama ini kamu berikan bisa kembali kepadamu dalam bentuk yang jauh lebih indah." },
      { nama: "Eunike Stefani Pondalos", foto: "img/anggota/foto-11.webp", pesan: "Eunike, saya salut dengan caramu menjalani banyak hal sekaligus dan tetap berusaha menunjukkan keceriaan di tengah kesibukanmu. Saya tahu menjadi orang yang harus menangani banyak hal bukan sesuatu yang mudah, tetapi kamu selalu berusaha menjalaninya. Semoga setelah ini kamu juga tidak lupa memberikan waktu untuk dirimu sendiri, beristirahat, dan menikmati setiap proses yang kamu jalani. Terima kasih sudah menjadi bagian dari cerita ini." },
      { nama: "Azka Rahman", foto: "img/anggota/foto-12.webp", pesan: "Azka, terima kasih sudah menjadi salah satu sumber keramaian dan tawa dalam kebersamaan kita. Rasanya selalu ada saja hal yang bisa kamu lakukan atau katakan untuk membuat suasana lebih hidup. Mungkin suatu saat nanti kita akan berada di tempat yang berbeda, tetapi semoga cerita-cerita lucu dan momen kebersamaan ini tetap menjadi kenangan yang bisa membuat kita tersenyum ketika mengingatnya. Tetaplah menjadi pribadi yang menyenangkan." },
      { nama: "Briliant Vilendro Kastilong", foto: "img/anggota/foto-13.webp", pesan: "Untuk kalian semua, ke mana pun langkah kalian membawa dan sejauh apa pun jarak memisahkan, doa-doa baik saya akan selalu menyertai kalian. Semoga hidup selalu memberikan kebahagiaan, kemudahan, dan hal-hal indah yang pantas kalian dapatkan. Mungkin saya tidak selalu bisa hadir di setiap perjalanan kalian, tetapi percayalah, saya akan selalu memeluk kalian melalui doa, di mana pun kalian berada. Selamanya." }
    ];
    // Foto bersama: isi nama file di dalam tanda kutip pertama. Boleh tambah baris.
    const FOTO_BERSAMA = [
      ["img/kantor/foto-14.webp", "Kami berdiri di sini, tidak tahu akan serindu ini."],
      ["img/kantor/foto-15.webp", "Pelukan yang diam-diam tidak ingin dilepas."],
      ["img/kantor/foto-16.webp", "Cermin itu tidak akan memantulkan kita selengkap ini lagi."],
      ["img/kantor/foto-17.webp", "Tawa konyol ini kelak membuat mata basah."],
      ["img/kantor/foto-18.webp", "Lucu sekali, sampai sakit mengingatnya."],
      ["img/kantor/foto-19.webp", "Pasirnya terlepas, seperti waktu kita."],
      ["img/kantor/foto-20.webp", "Sempit, tapi tidak ada yang ingin keluar dari bingkai."],
      ["img/kantor/foto-21.webp", "Senyum tersembunyi, sedihnya nanti tidak bisa."],
      ["img/kantor/foto-22.webp", "Jalan pulang yang kini tak bisa diulang."],
      ["img/kantor/foto-23.webp", "Antrean yang rela kami tunggu seumur hidup."],
      ["img/kantor/foto-24.webp", "Siapa lagi yang akan menertawakan pose ini?"],
      ["img/kantor/foto-25.webp", "Cemberut saja kami rindukan, apalagi senyumnya."],
      ["img/kantor/foto-26.webp", "Meja yang mungkin tak pernah penuh lagi."],
      ["img/kantor/foto-27.webp", "Hangatnya tertinggal, orangnya berpencar."],
      ["img/kantor/foto-28.webp", "Mangkuk kosong, sebentar lagi kursinya juga."],
      ["img/kantor/foto-29.webp", "Tidak tahu malu, karena merasa sudah di rumah."],
      ["img/kantor/foto-30.webp", "Tatapan itu sudah tahu jawabannya: iya."],
      ["img/kantor/foto-31.webp", "Simpan senyum ini, sebelum jadi kenangan."],
      ["img/kantor/foto-32.webp", "Kertas bisa dibawa pulang. Harinya tidak."],
      ["img/kantor/foto-33.webp", "Kecil di saku, berat di dada."],
      ["img/kantor/foto-34.webp", "Simulasinya selesai. Perpisahannya sungguhan."],
      ["img/kantor/foto-35.webp", "Kami akan lewat lagi, dalam ingatan saja."],
      ["img/kantor/foto-36.webp", "Tali nama dilepas, semoga ikatannya tidak."],
      ["img/kantor/foto-37.webp", "Temuan kecil yang kelak membuat kami menangis."],
      ["img/kantor/foto-38.webp", "Lelah bersama ternyata lebih baik daripada rindu sendiri."],
      ["img/kantor/foto-39.webp", "Langkah berdampingan sebelum arah kita berbeda."],
      ["img/kantor/foto-40.webp", "Satu kelas, lalu satu per satu pergi."],
      ["img/kantor/foto-41.webp", "Lagunya akan terputar lagi, tanpa kalian."],
      ["img/kantor/foto-42.webp", "Di sini suara kami belajar berani. Kini bergetar."],
      ["img/kantor/foto-43.webp", "Layar itu akan mati. Ingatan ini jangan."],
      ["img/kantor/foto-44.webp", "Kursi yang sebentar lagi kembali diam."],
      ["img/kantor/foto-45.webp", "Tertawalah, sebelum tinggal gemanya."],
      ["img/kantor/foto-46.webp", "Satu jepretan untuk menahan yang akan hilang."],
      ["img/kantor/foto-47.webp", "Sibuk yang suatu hari ingin kami ulangi."],
      ["img/kantor/foto-48.webp", "Jedanya singkat. Kebersamaannya juga."],
      ["img/kantor/foto-49.webp", "Natal akan datang lagi. Kita belum tentu."],
      ["img/kantor/foto-50.webp", "Empat senyum yang kelak saling mencari."],
      ["img/kantor/foto-51.webp", "Kesal sebentar, rindunya bertahun-tahun."],
      ["img/kantor/foto-52.webp", "Bangku kayu itu masih ada. Kita tidak."],
      ["img/kantor/foto-53.webp", "Kipasnya dikembalikan, kenangannya tidak bisa."],
      ["img/kantor/foto-54.webp", "Berdua saja sudah cukup membuat rindu."],
      ["img/kantor/foto-55.webp", "Meja akan dibersihkan, seolah kita tak pernah ada."],
      ["img/kantor/foto-56.webp", "Cerita yang menyusul itu belum selesai."],
      ["img/kantor/foto-57.webp", "Rasa itu tak akan sama tanpa kalian."],
      ["img/kantor/foto-58.webp", "Lapar bisa hilang. Rindu ini tidak."],
      ["img/kantor/foto-59.webp", "Kenyang dan senang, belum tahu akan kehilangan."],
      ["img/kantor/foto-60.webp", "Galak sedikit, sayangnya banyak."],
      ["img/kantor/foto-61.webp", "Lingkaran itu akhirnya harus terbuka."],
      ["img/kantor/foto-62.webp", "Suatu hari yang tersisa hanya sunyi."],
      ["img/kantor/foto-63.webp", "Malam itu berakhir. Kami belum rela."],
      ["img/kantor/foto-64.webp", "Hangat yang akan kami cari di tempat lain."],
      ["img/kantor/foto-65.webp", "Senja terakhir selalu terlihat paling indah."],
      ["img/liburan/foto-66.webp", "Di pintu mobil itu, tawa kita masih ringan terbawa angin."],
      ["img/liburan/foto-67.webp", "Momen belum siap bergaya yang justru paling jujur."],
      ["img/liburan/foto-68.webp", "Berbaris rapi, sebelum arah langkah kita berbeda."],
      ["img/liburan/foto-69.webp", "Pose seadanya yang kelak membuat kita tersenyum sendiri."],
      ["img/liburan/foto-70.webp", "Menunjuk kamera, seolah berjanji tidak akan saling lupa."],
      ["img/liburan/foto-71.webp", "Merapat sedekat mungkin, selagi belum ada jarak."],
      ["img/liburan/foto-72.webp", "Sepiring ramai yang rasanya tak akan sama kalau makan sendiri."],
      ["img/liburan/foto-73.webp", "Ombak datang dan pergi. Kita pernah berdiri di sini."],
      ["img/liburan/foto-74.webp", "Langkah di pasir sudah terhapus ombak, ceritanya tidak."],
      ["img/liburan/foto-75.webp", "Angin laut hari itu membawa tawa yang sulit diulang."],
      ["img/liburan/foto-76.webp", "Langit senja di ujung hari, tenang tapi terasa berat."],
      ["img/liburan/foto-77.webp", "Malam yang rasanya ingin dipanjangkan sedikit lagi."],
      ["img/liburan/foto-78.webp", "Duduk di atas karang, menatap hari yang pelan-pelan habis."],
      ["img/liburan/foto-79.webp", "Tenang di luar, diam-diam menyimpan rindu yang sama."],
      ["img/liburan/foto-80.webp", "Lautnya akan tetap di sana. Kita yang harus pulang."],
      ["img/liburan/foto-81.webp", "Sebelum aba-aba foto, obrolan kecil itu sudah cukup hangat."],
      ["img/liburan/foto-82.webp", "Satu lagi baru menyusul ke bingkai, biar semuanya muat."],
      ["img/liburan/foto-83.webp", "Saling merapat di tepi pantai, menantang angin sore."],
      ["img/liburan/foto-84.webp", "Satu detik yang sama, tapi rasanya tak pernah membosankan."],
      ["img/liburan/foto-85.webp", "Tiba-tiba malu di tengah tawa—momen paling susah diulang."],
      ["img/liburan/foto-86.webp", "Berdiri sejajar di atas pasir, seperti tak ingin hari itu selesai."],
      ["img/liburan/foto-87.webp", "Masih sempat saling mengingatkan sebelum senja benar-benar turun."],
      ["img/liburan/foto-88.webp", "Bordes kereta yang sempit jadi terasa luas saat bersama kalian."],
      ["img/liburan/foto-89.webp", "Kartu UNO dan tawa tengah malam di atas karpet yang sama."],
      ["img/liburan/foto-90.webp", "Duduk lesehan sampai larut, cuma takut paginya cepat datang."],
      ["img/liburan/foto-91.webp", "Lauk sederhana, tapi makannya rame-rame terasa istimewa."],
      ["img/liburan/foto-92.webp", "Ekspresi paling lepas sebelum kereta membawa kita pulang."],
      ["img/liburan/foto-93.webp", "Sempit-sempitan di gerbong, nanti justru ini yang paling dicari."],
      ["img/liburan/foto-94.webp", "Tangan terangkat di akhir hari—kami pernah sebahagia ini."],
      ["img/liburan/foto-95.webp", "Berdesakan di dalam angkot, tapi tidak ada yang mengeluh."],
      ["img/liburan/foto-96.webp", "Melangkah masuk satu per satu dengan tas penuh cerita."],
      ["img/liburan/foto-97.webp", "Perjalanan sederhana yang kelak paling ingin kami ulang."],
      ["img/liburan/foto-98.webp", "Di bawah payung putih dan langit senja, waktu terasa pelan."],
      ["img/liburan/foto-99.webp", "Menatap laut yang sama, sebelum semuanya jadi kenangan."],
      ["img/liburan/foto-100.webp", "Mengitari kompor kecil di teras malam, hangatnya sampai ke hati."],
      ["img/liburan/foto-101.webp", "Tawa malam yang jujur di bawah lampu seadanya."],
      ["img/liburan/foto-102.webp", "Dua jari dan senyum yang rasanya masih terdengar sampai besok."],
      ["img/liburan/foto-103.webp", "Cerita pelan di sela menunggu panggangan matang."],
      ["img/liburan/foto-104.webp", "Gaya konyol di depan kamera, karena malam itu terasa milik kita."],
      ["img/liburan/foto-105.webp", "Ada yang mengoles bumbu, ada yang sibuk mengabadikan—semuanya hangat."],
      ["img/liburan/foto-106.webp", "Asap bakaran dan obrolan ringan yang tidak ingin cepat usai."],
      ["img/liburan/foto-107.webp", "Menyiapkan tripod di sudut teras, biar kebersamaan malam ini tidak hilang."],
      ["img/liburan/foto-108.webp", "Duduk melingkar di lantai, sesederhana itu sudah cukup membuat betah."],
      ["img/liburan/foto-109.webp", "Wajan kecil itu menyatukan banyak tangan dan banyak cerita."],
      ["img/liburan/foto-110.webp", "Tawa paling lepas selalu lahir dari hal-hal kecil di malam seperti ini."],
      ["img/liburan/foto-111.webp", "Berbagi tempat duduk, berbagi lauk, berbagi malam terakhir."],
      ["img/liburan/foto-112.webp", "Suasana mulai tenang, tapi obrolan masih terus mengalir."],
      ["img/liburan/foto-113.webp", "Malam makin larut, belum ada satu pun yang benar-benar ingin beranjak."],
      ["img/liburan/foto-114.webp", "Piring-piring mulai kosong, tinggal kenangan yang masih penuh."],
      ["img/liburan/foto-115.webp", "Gaya bebas di sofa ruang tamu, sebelum semuanya harus rapi lagi."],
      ["img/liburan/foto-116.webp", "Duduk berdua di halaman malam itu, angin dan ceritanya sama-sama tenang."],
      ["img/liburan/foto-117.webp", "Senyum di sela aroma bakaran—sederhana, tapi sulit dilupakan."],
      ["img/liburan/foto-118.webp", "Tangan-tangan yang sibuk membalik sosis, biar semua kebagian hangatnya."],
      ["img/liburan/foto-119.webp", "Sumpit di tangan dan tawa yang muncul tanpa perlu aba-aba."],
      ["img/liburan/foto-120.webp", "Serius menjaga panggangan, padahal yang paling dijaga itu kebersamaannya."],
      ["img/photobox/foto-121.webp", "Berdesakan di dalam photobox, semua ingin wajahnya tetap masuk bingkai."],
      ["img/photobox/foto-122.webp", "Pose paling konyol yang justru paling sering kita lihat ulang."],
      ["img/photobox/foto-123.webp", "Senyum rapat-rapat sebelum hitungan mundur kamera habis."],
      ["img/photobox/foto-124.webp", "Ekspresi bebas tanpa jaim, karena sudah merasa di rumah sendiri."],
      ["img/photobox/foto-125.webp", "Duduk rapi sebentar, biar terlihat seperti foto keluarga besar."],
      ["img/photobox/foto-126.webp", "Tangan di bahu dan senyum yang hangat—lengkap rasanya."],
      ["img/photobox/foto-127.webp", "Tawa pecah di tengah pemotretan, sampai lupa harus bergaya."],
      ["img/photobox/foto-128.webp", "Lanyard LSF melingkar di leher, tanda kita pernah berjuang bersama."],
      ["img/photobox/foto-129.webp", "Merapat lagi, takut nanti rindu tidak punya cukup bukti."],
      ["img/photobox/foto-130.webp", "Kacamata hitam dan gaya santai yang bikin suasana langsung cair."],
      ["img/photobox/foto-131.webp", "Saling menempel pipi dan bahu—semoga jarak nanti tidak mengubah ini."],
      ["img/photobox/foto-132.webp", "Gaya formal versi kita, tetap saja ada yang tersenyum jail."],
      ["img/photobox/foto-133.webp", "Jari peace, jempol, dan tawa yang tidak pernah kehabisan energi."],
      ["img/photobox/foto-134.webp", "Satu bingkai studio yang akan selalu mengingatkan siapa kita dulu."],
      ["img/photobox/foto-135.webp", "Gaya bebas terakhir di depan kamera, sampai jumpa di versi terbaik kita."],
      ["img/photobox/foto-136.webp", "Selfie singkat di bawah matahari sebelum semuanya berpencar."],
      ["img/photobox/foto-137.webp", "Satu lagi jepretan rapat yang penuh wajah ceria dan jahil."],
      ["img/photobox/foto-138.webp", "Saling menoleh dan tertawa—momen kecil yang paling hangat."],
      ["img/photobox/foto-139.webp", "Tangan terlipat kompak, gaya andalan keluarga Batch 4."],
      ["img/photobox/foto-140.webp", "Ekspresi kaget dan lucu yang tidak pernah gagal bikin tersenyum."],
      ["img/photobox/foto-141.webp", "Pose acak di tengah tawa, karena bersama kalian selalu seru."],
      ["img/photobox/foto-142.webp", "Semua berkumpul di tengah bingkai, tidak ada yang tertinggal."],
      ["img/photobox/foto-143.webp", "Menunjuk ke depan—semoga langkah kita semua selalu dimudahkan."],
      ["img/photobox/foto-144.webp", "Kacamata hitam, topi koboi, dan kenangan yang tidak akan luntur."],
      ["img/photobox/foto-145.webp", "Senyum paling tulus dari orang-orang yang pernah berjalan bersama."],
      ["img/photobox/foto-146.webp", "Satu momen lagi di studio, biar rindu punya banyak tempat pulang."],
      ["img/photobox/foto-147.webp", "Tangan mengatup, mengucap terima kasih untuk seluruh perjalanan ini."],
      ["img/photobox/foto-148.webp", "Salam rock terakhir dari Batch 4—keras di gaya, lembut di hati."],
      ["img/photobox/foto-149.webp", "Gaya cakar dan tawa pecah—hari itu semua terlihat tanpa beban."],
      ["img/photobox/foto-150.webp", "Selfie bertiga yang penuh ekspresi, hangat seperti biasa."],
      ["img/photobox/foto-151.webp", "Dua jari dan senyum jahil yang selalu bisa menghidupkan suasana."],
      ["img/photobox/foto-152.webp", "Berjalan beriringan di bawah matahari sore, sebelum pulang masing-masing."],
      ["img/photobox/foto-153.webp", "Tawa spontan di pinggir jalan yang justru terasa paling tulus."],
      ["img/photobox/foto-154.webp", "Selalu ada saja yang ikut tertawa di belakang kamera."],
      ["img/photobox/foto-155.webp", "Di depan cermin studio, sempat-sempatnya mengabadikan satu bingkai lagi."],
      ["img/photobox/foto-156.webp", "Satu jepretan singkat yang penuh tawa kecil."],
      ["img/photobox/foto-157.webp", "Jari hati kecil untuk kenangan yang terasa besar."],
      ["img/photobox/foto-158.webp", "Berdua di depan cermin, menyimpan senyum sebelum berpisah."],
      ["img/photobox/foto-159.webp", "Selalu ada yang diam-diam muncul di belakang saat bercermin."],
      ["img/photobox/foto-160.webp", "Cermin studio itu jadi saksi betapa nyamannya kita bersama."],
      ["img/kantor/foto-161.webp", "Duduk di kursi merah ruang tayang, menyimak cerita dan pengalaman baru."],
      ["img/kantor/foto-162.webp", "Meja rapat yang penuh catatan, tawa kecil, dan rasa ingin tahu."],
      ["img/kantor/foto-163.webp", "Belajar banyak hal dari para mentor di ruangan yang terasa makin akrab."],
      ["img/kantor/foto-164.webp", "Menyimak materi tentang GNBSM, langkah kecil mengenal dunia sensor."],
      ["img/kantor/foto-165.webp", "Berdiri bersama di ruang rapat LSF—satu tim yang dulu terasa baru."],
      ["img/photobox/foto-166.webp", "Cermin biru di studio itu memantulkan kita dalam satu bingkai utuh."],
      ["img/kantor/foto-167.webp", "Kelas daring pertama lewat layar, wajah-wajah yang baru mulai saling kenal."],
      ["img/kantor/foto-168.webp", "Salam literasi dari layar Zoom—jarak tak menghalangi semangat kita."],
      ["img/kantor/foto-169.webp", "Mendengarkan pemaparan tugas dan wewenang LSF dengan penuh perhatian."],
      ["img/kantor/foto-170.webp", "Salam LSF bersama di ruang rapat, sebelum hari-hari magang berlalu cepat."],
      ["img/kantor/foto-171.webp", "Tiga jari dan senyum bangga di bawah lambang Garuda ruang rapat."],
      ["img/kantor/foto-172.webp", "Diskusi santai di meja kaca, di antara tawa dan catatan harian."],
      ["img/kantor/foto-173.webp", "Satu bingkai di ruang tayang 1 SKS, kenangan belajar yang tidak terulang."],
      ["img/kantor/foto-174.webp", "Menyimak paparan pemantauan layar Indonesia bersama para mentor."],
      ["img/kantor/foto-175.webp", "Foto bersama di ruang rapat LSF—terima kasih sudah menerima kami."]
    ];
    const LAGU = { senang: "", sedih: "" };      // opsional, contoh: "lagu/senang.mp3"

    const TEKS = {
      senang: {
        judul: "Kami bangga, meski dada ini sesak",
        cerita: "Hari-hari biasa itu ternyata hadiah. Kami baru tahu harganya ketika waktunya habis.",
        lirik: "Kursimu di sebelah kursiku\nbesok tinggal kursi saja\nterima kasih pernah duduk di situ\nsampai hari biasa terasa berharga",
        pesan: ["Terima kasih, pernah membuat hari terasa ringan."]
      },
      sedih: {
        judul: "Lampu menyala, kursi kita mulai kosong",
        cerita: "Besok tak ada lagi yang memanggil dari meja sebelah. Ruangan itu tetap ada, tapi kita tak lagi berkumpul di sana. Ternyata berpamitan seberat ini.",
        lirik: "Aku ingin waktu berhenti sebentar\nSupaya pamit tak perlu terdengar\nKursi itu kini diam menunggu\nNamamu masih terngiang di situ\n\nBila jalan kita tak lagi satu\nDoaku tetap pulang kepadamu\nJika nanti kau lupa wajahku\nIngat saja, aku pernah menyayangimu",
        pesan: ["Aku pura-pura kuat, padahal tidak siap berpisah denganmu.", "Maaf, aku baru sadar kamu seberharga ini saat harus pamit.", "Besok aku masih akan menoleh ke tempat dudukmu.", "Jangan jadi asing, ya. Itu yang paling aku takutkan.", "Terima kasih pernah jadi rumah. Berat sekali melepasmu."]
      }
    };

    let mood = "senang", main = false, ini = 0, ctx, keluar, jam, audio;
    const $ = id => document.getElementById(id);
    const inisial = n => n.split(" ").slice(0, 2).map(k => k[0]).join("");
    const pengintai = new IntersectionObserver(d => d.forEach(e => {
      if (!e.isIntersecting) return;
      pengintai.unobserve(e.target); e.target.muat();
    }), { rootMargin: "600px 0px" });
    function isiFoto(el, src, cadangan) {
      el.textContent = cadangan;
      const daftar = [].concat(src || []), tanda = el.tanda = {};
      const coba = i => {
        if (!daftar[i]) return;
        const g = new Image(); g.alt = cadangan || "Foto kenangan";
        g.onload = () => { if (el.tanda === tanda) { el.replaceChildren(g); el.parentElement.classList.remove("kosong"); } };
        g.decoding = "async"; g.onerror = () => coba(i + 1); g.src = daftar[i];
      };
      if (el.parentElement?.classList.contains("polaroid")) { el.muat = () => coba(0); pengintai.observe(el); }
      else coba(0);
    }

    ANGGOTA.forEach((a, i) => {
      const b = document.createElement("button");
      b.className = "polaroid";
      b.innerHTML = '<div class="foto"></div><span></span>';
      isiFoto(b.firstChild, a.foto, inisial(a.nama));
      b.lastChild.textContent = a.nama;
      b.onclick = () => buka(i);
      $("grid").append(b);
    });
    FOTO_BERSAMA.forEach(([src, cerita], i) => {
      const b = document.createElement("button"), cad = "Foto bersama " + (i + 1);
      b.className = "polaroid"; b.innerHTML = '<div class="foto"></div><span></span>';
      isiFoto(b.firstChild, src, cad); b.lastChild.textContent = cerita;
      b.onclick = () => { lihat(src, cad, cerita); };
      $("film").append(b);
    });

    function lihat(src, cad, cerita) { isiFoto($("gFoto"), src, cad); $("gCerita").textContent = cerita; $("besar").showModal(); }

    const ADEGAN = ["Hari pertama kita duduk berjauhan. Andai tahu secepat ini, kita akan mendekat lebih awal.",
      "Lalu ada yang menitip kopi, ada yang menunggu sebelum makan. Tidak ada yang sadar itu akan dirindukan.",
      "Di ruang tayang yang gelap, kita diam berdampingan. Diam yang tidak akan terulang.",
      "Ada makan siang terakhir. Kita tidak tahu yang mana, sampai semuanya lewat.",
      "Grup chat akan pelan. Satu pesan tak dibalas, lalu tak ada lagi yang mengirim.",
      "Tapi kamu pernah punya dua belas orang yang menoleh saat kamu diam."];
    let adg = 0;
    function munculkan(id, teks) { const el = $(id); el.textContent = teks; el.classList.remove("muncul"); void el.offsetWidth; el.classList.add("muncul"); }
    function lanjut() { munculkan("adegan", ADEGAN[adg++ % ADEGAN.length]); }

    const SURAT = `Untuk kalian,

Surat ini kutulis berkali-kali. Selalu berhenti di kalimat yang sama: aku belum siap.

Kalau nanti aku hanya tersenyum lalu buru-buru pulang, jangan salah paham. Kalau aku berdiri lebih lama, aku tidak sanggup pergi.

Aku datang untuk belajar. Tidak ada yang memberi tahu bahwa pelajaran tersulitnya adalah meninggalkan orang yang sudah terasa seperti rumah.

Maaf untuk kata yang pernah melukai. Maaf untuk terima kasih yang terlalu sering kutunda. Maaf kalau aku tidak pernah bilang bahwa aku sayang.

Bertahun-tahun nanti mungkin aku lupa tanggalnya, lupa urutan ceritanya. Tapi aku tidak akan lupa rasanya punya kalian.

Kalau suatu malam duniamu terasa berat, ingat bahwa di satu masa, ada ruangan yang lebih hangat karena kamu ada di dalamnya.

Selamat menjalani hidupmu selanjutnya. Berbahagialah, sungguh.

Tapi jangan lupa aku, ya.`;
    function bukaSurat(btn) {
      btn.hidden = true; const el = $("surat"); el.style.display = "block";
      requestAnimationFrame(() => el.classList.add("terbuka"));
      let i = 0;
      const t = setInterval(() => { el.textContent = SURAT.slice(0, ++i); if (i >= SURAT.length) clearInterval(t); }, 45);
    }

    function lepaskanHati(el) {
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
      const r = el.getBoundingClientRect();
      ["🤍", "✨"].forEach((ikon, idx) => {
        const s = document.createElement("span");
        s.className = "jejak-pamit";
        s.textContent = ikon;
        s.style.left = (r.left + r.width / 2 + (idx ? 10 : -10)) + "px";
        s.style.top = (r.top + r.height * .3) + "px";
        s.style.animationDelay = (idx * .18) + "s";
        s.onanimationend = () => s.remove();
        document.body.append(s);
      });
    }

    let kosong = 0;
    ANGGOTA.forEach(a => {
      const k = a.nama.split(" "), p = k[0] === "Muhammad" ? k[1] : k[0], b = document.createElement("button");
      b.textContent = p;
      b.onclick = () => {
        if (b.classList.contains("pergi")) return;
        b.classList.add("pergi"); b.dataset.jam = new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }); kosong++;
        lepaskanHati(b);
        munculkan("pamit", kosong < ANGGOTA.length
          ? p + " berdiri, mendorong kursinya pelan, lalu menoleh. Tidak ada yang sanggup bilang selamat tinggal."
          : "Semua kursi sudah kosong. Tinggal sunyi yang masih menyebut nama kalian. 🤍");
      };
      $("kursi").append(b);
    });

    function lentera() {
      const t = $("isi").value.trim(); if (!t) return;
      const d = document.createElement("div"); d.className = "lentera"; d.textContent = t;
      d.style.left = 12 + Math.random() * 68 + "vw";
      d.style.setProperty("--ayun", ((Math.random() * 70 - 35) | 0) + "px");
      d.style.animationDuration = (10.5 + Math.random() * 4) + "s";
      d.onanimationend = () => d.remove(); document.body.append(d); $("isi").value = "";
    }
    $("isi").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); lentera(); } });
    $("kredit").innerHTML = "<div><h3>Dibintangi oleh</h3>" + ANGGOTA.map(a => "<p>" + a.nama + "</p>").join("") + "<br><h3>Lokasi</h3><p>Lembaga Sensor Film</p><br><h3>Terima kasih untuk</h3><p>Bapak, Ibu, dan para mentor</p><p>setiap tawa, lelah, dan revisi</p><br><h3>Selamat menjalani hidup selanjutnya</h3><p>Terbanglah jauh. Tapi jangan lupa,<br>kita pernah saling punya.</p><br><h2>Bersambung...</h2><p>di kesuksesan kita masing-masing</p></div>";
    if (!matchMedia("(prefers-reduced-motion:reduce)").matches) {
      const gl = $("kredit"), kr = gl.parentElement; gl.append(gl.firstChild.cloneNode(true));
      let pos = 0, diam = 0, lalu = 0, tampak = false;
      new IntersectionObserver(d => tampak = d[0].isIntersecting).observe(kr);
      ["pointerdown", "pointerup", "wheel", "touchstart", "touchmove", "touchend", "keydown"].forEach(e => kr.addEventListener(e, () => diam = performance.now() + 2500, { passive: true }));
      const jalan = t => {
        if (!tampak || document.body.classList.contains("film")) { lalu = t; return requestAnimationFrame(jalan); }
        const h = gl.lastChild.offsetTop - gl.firstChild.offsetTop, dt = Math.min(t - lalu, 50), manual = t < diam; lalu = t;
        if (h > 0) {
          pos = manual ? kr.scrollTop : pos + dt * .03;
          if (pos >= h) { pos -= h; kr.scrollTop = pos } else if (manual && pos < 1) { pos += h; kr.scrollTop = pos } else if (!manual) kr.scrollTop = pos;
        }
        requestAnimationFrame(jalan);
      };
      requestAnimationFrame(jalan);
    }

    function buka(i) {
      ini = (i + ANGGOTA.length) % ANGGOTA.length;
      const a = ANGGOTA[ini], p = TEKS[mood].pesan;
      isiFoto($("pFoto"), a.foto, inisial(a.nama));
      $("pNama").textContent = a.nama;
      $("pPesan").textContent = a.pesan || UNTUK[ini % UNTUK.length];
      if (!$("pop").open) $("pop").showModal();
    }
    function suasana(m) {
      mood = m;
      document.body.classList.toggle("sedih", m === "sedih");
      $("bS").classList.toggle("aktif", m === "senang");
      $("bD").classList.toggle("aktif", m === "sedih");
      ["judul", "cerita", "lirik"].forEach(k => $(k).textContent = TEKS[m][k]);
      warna();
    }

    /* Musik: Web Audio, dengan lagu.mp3 opsional */
    let master, saring, bus, senyap = false, bar = 0, pudar;
    const AKOR = [[41, 57, 60, 64, 67], [40, 55, 59, 62, 67], [38, 53, 57, 60, 64], [36, 52, 55, 59, 62]];
    const vol = () => senyap ? 0 : +$("vol").value;
    function nada(n, t, d, v, tipe, serang) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = tipe; o.frequency.value = 440 * 2 ** ((n - 69) / 12); o.detune.value = Math.random() * 8 - 4;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + serang); g.gain.exponentialRampToValueAtTime(.001, t + d);
      o.connect(g).connect(bus); o.start(t); o.stop(t + d);
    }
    function warna() { if (ctx) saring.frequency.setTargetAtTime(mood === "sedih" ? 700 : 2400, ctx.currentTime, 1); }
    function birama() {
      const a = AKOR[bar++ % 4], t = ctx.currentTime + .05;
      nada(a[0], t, 7, .12, "sine", 1);
      a.slice(1).forEach(n => nada(n, t, 7.5, .025, "sawtooth", 2.5));
      [1, 3, 4, 2].forEach((i, k) => { const w = t + k * 1.5 + .3; nada(a[i] + 12, w, 2.6, .08, "sine", .02); nada(a[i] + 24, w, .9, .015, "sine", .01); });
    }
    const berkasLagu = {};
    const berkas = src => berkasLagu[src] ||= Object.assign(new Audio(), { preload: "auto", loop: true, src });
    berkas(LAGU.sedih || "lagu.mp3");
    function putar() {
      main = true; $("bM").textContent = "Jeda lagu";
      if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); saring = ctx.createBiquadFilter(); saring.connect(master).connect(ctx.destination); }
      ctx.resume(); warna(); master.gain.value = vol();
      bus = ctx.createGain(); bus.connect(saring); birama(); jam = setInterval(birama, 6400);
      const file = audio = berkas(LAGU[mood] || "lagu.mp3"); file.volume = 0;
      file.onplaying = () => {
        file.onplaying = null; // jangan fade ulang setelah buffering
        let k = 0; clearInterval(pudar); bus.gain.setTargetAtTime(0, ctx.currentTime, 1);
        pudar = setInterval(() => { k = Math.min(1, k + .05); file.volume = vol() * k; if (k === 1) { clearInterval(pudar); clearInterval(jam); } }, 150);
      };
      file.play().catch(() => { });
    }
    function henti() {
      main = false; $("bM").textContent = "Putar lagu"; clearInterval(jam); clearInterval(pudar);
      if (bus) bus.disconnect(); if (audio) { audio.onplaying = null; audio.pause(); }
    }
    function musik() { main ? henti() : putar(); }
    $("vol").oninput = () => { if (master) master.gain.value = vol(); if (audio) audio.volume = vol(); };
    $("bSen").onclick = e => { senyap = !senyap; e.target.textContent = senyap ? "Bunyikan" : "Senyapkan"; e.target.setAttribute("aria-pressed", senyap); $("vol").oninput(); };
    function mulai() { $("pembuka").classList.add("tutup"); filmTerakhir(); }

    const UNTUK = ["Aku sudah menyiapkan kata pamit untukmu, tapi hilang semua saat melihat wajahmu. Yang tersisa cuma satu: jangan pergi dulu.", "Ada hari yang hampir membuatku menyerah. Aku bertahan karena kamu duduk di situ. Besok, aku harus bertahan sendirian.", "Nanti ada cerita lucu, dan aku akan refleks mencarimu. Lalu aku ingat, kamu sudah tidak di sebelahku.", "Maaf, terlalu sering kukira masih ada besok. Sekarang besok itu datang, tanpa kamu di dalamnya.", "Kalau tadi aku banyak bercanda, itu karena diam sedikit saja aku pasti menangis.", "Aku tidak takut kamu pergi jauh. Aku takut suatu hari kita berpapasan, lalu hanya saling tersenyum seperti orang asing.", "Terima kasih sudah menungguku saat aku tertinggal. Kali ini kita sama-sama berjalan, tapi tidak ke arah yang sama.", "Aku akan lupa banyak hal. Tapi suaramu memanggil namaku, semoga itu yang paling terakhir hilang.", "Pergilah dan jadilah hebat.", "Kursimu besok tetap di sana. Aku tidak tahu harus bagaimana setiap kali tidak sengaja menoleh ke arahnya.", "Kita tidak sempat foto berdua sebanyak itu, tidak sempat cerita sampai habis. Ternyata yang paling sakit adalah semua yang belum sempat.", "Kalau suatu malam kamu merasa sendirian, ingat ada yang pernah sangat senang hanya karena kamu datang.", "Aku ingin bilang sampai jumpa. Yang membuat suaraku bergetar, aku tidak tahu kapan jumpa itu ada."];
    let naskah = [], no = 0, jeda, rekaman;
    function filmTerakhir() {
      document.body.classList.add("film");
      if (mood !== "sedih") suasana("sedih");
      if (!main) putar();
      const t = teks => ({ teks });
      naskah = [t("Letakkan dulu semua yang kamu pegang.\nLihat baik-baik. Mungkin ini terakhir kalinya kita lengkap."),
      t("Dulu, tiga belas orang asing masuk ke cerita yang sama."),
      t("Tidak ada yang berjanji akan saling menyayangi.\nItu terjadi begitu saja."),
      ...ANGGOTA.map((a, i) => ({ nama: a.nama, teks: a.pesan || UNTUK[i % UNTUK.length], foto: a.foto, cad: inisial(a.nama), suara: a.suara })),
      ...[
        t("Lima tahun dari sekarang, kamu menemukan satu foto lama."),
        t("Kamu memperbesarnya.\nMencari wajah mereka satu per satu."),
        t("Kamu rela menukar banyak hal demi mengulang satu hari saja.\nSatu makan siang. Satu obrolan sore."),
        t("Tapi hari itu tidak bisa diputar ulang."),
        t("Hari itu adalah hari ini.\nDan sebentar lagi selesai."),
        t("Jadi sebelum pulang, lihat orang di sebelahmu.\nPegang tangannya. Katakan yang selama ini kamu tahan."),
        t("Terima kasih sudah bertahan bersama.\nKami bangga. Sungguh bangga."),
        t("Selamat jalan, Batch 4.\nBerbahagialah, walau bukan lagi bersama kami.\nKursimu boleh kosong.\nTempatmu di hati kami tidak. 🤍")].map(x => ({ ...x, foto: FOTO_BERSAMA[0][0], cad: "Foto bersama di LSF Corner", penutup: true }))];
      no = 0; $("bioskop").classList.add("buka"); adeganFilm();
    }
    const siap = new Map();
    function ambilFoto(src, alt) {
      let g = siap.get(src);
      if (!g) { g = new Image(); g.src = src; g.decode?.().catch(() => { }); siap.set(src, g); }
      g.alt = alt;
      return g;
    }
    function adeganFilm() {
      clearTimeout(jeda); if (rekaman) { rekaman.onended = null; rekaman.pause(); rekaman = null; }
      const n = naskah[no++]; if (!n) return tutupFilm();
      const f = $("bFoto"), tetap = n.penutup && f.classList.contains("corner") && !f.hidden;
      f.hidden = n.cad === undefined;
      f.classList.toggle("lebar", !n.nama);
      f.classList.toggle("corner", !!n.penutup);
      if (!f.hidden && !tetap) { f.replaceChildren(ambilFoto(n.foto, n.cad)); f.classList.remove("muncul"); void f.offsetWidth; f.classList.add("muncul"); }
      if (naskah[no]?.foto) ambilFoto(naskah[no].foto, naskah[no].cad);
      munculkan("bNama", n.nama || ""); munculkan("bTeks", n.teks);
      const lanjutkan = ms => { clearTimeout(jeda); if (no < naskah.length) jeda = setTimeout(adeganFilm, ms); };
      if (n.suara) {
        rekaman = new Audio(n.suara); rekaman.onended = () => lanjutkan(1500);
        rekaman.play().catch(() => lanjutkan(7000));
      } else lanjutkan(Math.max(9000, n.teks.length * 65));
    }
    let jedaPudarRol;
    function mulaiPudarRol() {
      const awal = $("awal");
      if (!awal || !awal.classList.contains("segar") || document.body.classList.contains("film")) return;
      clearTimeout(jedaPudarRol);
      jedaPudarRol = setTimeout(() => awal.classList.remove("segar"), 1200);
    }
    function tutupFilm() {
      clearTimeout(jeda); if (rekaman) { rekaman.onended = null; rekaman.pause(); }
      $("bioskop").classList.remove("buka");
      document.body.classList.remove("film");
      suasana("sedih");
      mulaiPudarRol();
    }
    function stempel() {
      $("cap").classList.add("kena");
      for (let i = 0; i < 30; i++)jatuhkan();
    }
    function jatuhkan() {
      const s = document.createElement("span");
      s.className = "jatuh";
      s.textContent = mood === "senang" ? ["🌼", "✨", "🧡"][Math.random() * 3 | 0] : ["🍂", "💧"][Math.random() * 2 | 0];
      s.style.left = Math.random() * 100 + "vw";
      s.style.animationDuration = 5 + Math.random() * 6 + "s";
      s.onanimationend = () => s.remove();
      document.body.append(s);
    }
    let sisa = 100, tik;
    function mulaiTahan() {
      if (tik || sisa <= 0) return;
      $("tahan").classList.add("menahan");
      $("sisa").parentElement.classList.add("menahan");
      tik = setInterval(() => {
        sisa = Math.max(0, sisa - 1); $("sisa").style.width = sisa + "%";
        const k = { 97: "Tahan. Jangan dulu selesai.", 70: "Waktunya tetap berjalan.", 45: "Tawa itu, wajah-wajah itu, pelan-pelan jadi kenangan.", 20: "Sebentar lagi. Sudah bilang terima kasih?" }[sisa];
        if (k) munculkan("kataTahan", k);
        if (!sisa) { lepas(); munculkan("kataTahan", "Sekuat apa pun kita menahannya, hari ini tetap selesai. Tapi tidak ada yang bisa menghapus bahwa kita pernah bersama."); $("tahan").textContent = "Kita pernah ada di sini"; }
      }, 120);
    }
    function lepas() {
      $("tahan").classList.remove("menahan");
      $("sisa").parentElement.classList.remove("menahan");
      if (!tik) return; clearInterval(tik); tik = null;
      if (sisa) munculkan("kataTahan", "Kamu boleh melepas. Waktu pun tidak menunggu.");
    }
    const th = $("tahan");
    th.onpointerdown = mulaiTahan; th.onpointerup = th.onpointerleave = th.onpointercancel = th.onblur = lepas;
    th.onkeydown = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); mulaiTahan(); } };
    th.onkeyup = lepas; th.oncontextmenu = e => e.preventDefault();
    ANGGOTA.forEach(a => {
      const li = document.createElement("li"), g = new Image(), n = document.createElement("span"), h = document.createElement("b");
      g.loading = "lazy"; g.decoding = "async"; g.src = a.foto; g.alt = ""; n.textContent = a.nama; h.textContent = "Hadir";
      li.append(g, n, h); $("aDaftar").append(li);
    });
    const tunggu = ms => new Promise(r => setTimeout(r, ms));
    $("aMulai").onclick = async e => {
      const tombol = e.target, baris = [...$("aDaftar").children];
      tombol.disabled = true; $("aFoto").hidden = true; $("aKata").textContent = "";
      baris.forEach(li => li.className = "");
      for (const li of baris) {
        li.classList.add("panggil");
        const k = $("aDaftar").getBoundingClientRect();
        if (k.top < innerHeight && k.bottom > 0 && !document.body.classList.contains("film")) li.scrollIntoView({ block: "nearest", behavior: "smooth" });
        await tunggu(900); li.classList.add("hadir"); await tunggu(700);
      }
      await tunggu(800); munculkan("aKata", "Tiga belas. Lengkap.");
      await tunggu(3500); munculkan("aKata", "Besok, nama-nama ini tidak akan dipanggil berurutan lagi.");
      await tunggu(4500); munculkan("aKata", "Tapi hari ini kita semua menjawab.\nHadir. Bersama. Sampai akhir.");
      $("aFoto").firstElementChild.src = FOTO_BERSAMA[0][0]; $("aFoto").hidden = false;
      $("aFoto").classList.add("muncul");
      tombol.disabled = false; tombol.textContent = "Panggil sekali lagi";
    };
    suasana("sedih");
    $("awal").src = FOTO_BERSAMA[0][0];
    $("awal").classList.add("segar");
    const rol = document.querySelector(".rol");
    if (rol) {
      const tahanRol = () => {
        clearTimeout(jedaPudarRol);
        $("awal").classList.remove("segar");
        rol.classList.add("ditahan");
      };
      const lepasRol = () => rol.classList.remove("ditahan");
      rol.addEventListener("pointerdown", tahanRol);
      addEventListener("pointerup", lepasRol);
      ["pointerleave", "pointercancel", "blur"].forEach(ev => rol.addEventListener(ev, lepasRol));
      rol.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); tahanRol(); } });
      rol.addEventListener("keyup", lepasRol);
      new IntersectionObserver(d => {
        if (d[0].isIntersecting && $("pembuka").classList.contains("tutup")) mulaiPudarRol();
      }).observe(rol);
    }
    $("bNext").onclick = e => { e.stopPropagation(); adeganFilm(); };
    $("bPrev").onclick = e => { e.stopPropagation(); no = Math.max(0, no - 2); adeganFilm(); };
    addEventListener("keydown", e => { if (!$("bioskop").classList.contains("buka")) return; if (e.key === "Escape") tutupFilm(); if (e.key === "ArrowRight") adeganFilm(); if (e.key === "ArrowLeft") $("bPrev").click(); });
  