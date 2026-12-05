/* Bank Soal MHRN Pendidikan Pancasila — 10 butir per TP, dapat disunting guru. */
(function(){
'use strict';
const mcqTemplates=[
 {q:'Tujuan utama mempelajari materi “{title}” sesuai tujuan pembelajaran ini adalah …',o:['menghafal istilah tanpa menghubungkannya dengan kehidupan','memahami konsep dan menggunakannya secara bertanggung jawab','mencari kesalahan orang yang memiliki pandangan berbeda','menghindari keterlibatan dalam kehidupan bersama'],a:1,e:'Tujuan pembelajaran menekankan pemahaman konsep sekaligus penerapannya secara bertanggung jawab.'},
 {q:'Tindakan yang paling sesuai dengan tujuan pembelajaran “{tp}” adalah …',o:['mengambil keputusan sepihak tanpa mempertimbangkan pihak lain','menyampaikan pendapat dengan alasan dan menghormati hak orang lain','menyebarkan informasi yang belum diperiksa','menolak bekerja sama dengan orang yang berbeda pendapat'],a:1,e:'Sikap tersebut menunjukkan penerapan nilai kewarganegaraan yang bertanggung jawab dan menghormati orang lain.'},
 {q:'Ketika menghadapi persoalan yang berkaitan dengan {title}, langkah awal yang paling tepat adalah …',o:['mengumpulkan fakta dan mengenali pihak yang terdampak','langsung menyalahkan salah satu pihak','mengikuti pendapat terbanyak tanpa pertimbangan','menyebarkan dugaan agar masalah cepat diketahui'],a:0,e:'Pengambilan keputusan yang baik diawali dengan memahami fakta, konteks, dan pihak yang terdampak.'},
 {q:'Indikator bahwa murid memahami materi “{title}” secara bermakna ialah …',o:['mampu mengulang judul materi saja','mampu menjelaskan konsep, memberi alasan, dan menerapkannya pada situasi baru','mampu menyalin jawaban teman','mampu menyebutkan istilah tanpa contoh'],a:1,e:'Pemahaman bermakna tampak dari kemampuan menjelaskan, menalar, dan mentransfer konsep ke konteks nyata.'},
 {q:'Sikap yang perlu dihindari saat menerapkan pembelajaran tentang {title} adalah …',o:['terbuka terhadap bukti dan masukan','menghargai martabat setiap orang','bersikap diskriminatif dan mengabaikan hak pihak lain','bertanggung jawab atas keputusan'],a:2,e:'Diskriminasi dan pengabaian hak bertentangan dengan kehidupan bersama yang adil dan menghormati martabat manusia.'}
];
const essayTemplates=[
 {q:'Jelaskan dengan bahasamu sendiri konsep utama dalam materi “{title}”. Hubungkan jawabanmu dengan tujuan pembelajaran: {tp}',a:'Jawaban memuat pengertian/konsep inti yang tepat, sekurang-kurangnya dua unsur penting yang relevan, serta hubungan yang jelas dengan tujuan pembelajaran. Terima rumusan setara yang didukung alasan.'},
 {q:'Berikan dua contoh penerapan materi “{title}” di lingkungan rumah, sekolah, atau masyarakat. Jelaskan alasan setiap contoh.',a:'Jawaban memuat dua contoh yang realistis dan relevan, disertai alasan yang menunjukkan pemahaman konsep, tanggung jawab, dan penghormatan terhadap orang lain.'},
 {q:'Mengapa pemahaman tentang “{title}” penting bagi kehidupan sebagai warga negara? Jelaskan dampak jika prinsip yang dipelajari diabaikan.',a:'Jawaban menjelaskan manfaat bagi kehidupan bersama serta dampak yang masuk akal ketika prinsip diabaikan. Penilaian memperhatikan ketepatan konsep, hubungan sebab-akibat, dan argumentasi.'}
];
const cases=[
 {q:'STUDI KASUS: Di kelas/sekolah/lingkungan tempat tinggal muncul perbedaan pendapat terkait persoalan yang berhubungan dengan “{title}”. Sebagian orang ingin keputusan segera dibuat, sementara pihak lain meminta kesempatan menyampaikan alasan. Analisis persoalan tersebut berdasarkan tujuan pembelajaran: {tp}',a:'Pokok jawaban: mengidentifikasi persoalan dan pihak terdampak; membedakan fakta dengan pendapat; menggunakan konsep yang relevan; mempertimbangkan hak, kewajiban, keadilan, dan kepentingan bersama; menyusun penyelesaian yang dialogis serta dapat dilaksanakan.'},
 {q:'STUDI KASUS: Kamu menemukan informasi atau ajakan di ruang digital yang mengatasnamakan materi “{title}”, tetapi sumber dan kebenarannya belum jelas. Apa langkah yang akan kamu lakukan? Jelaskan alasan dan rencana tindakanmu.',a:'Pokok jawaban: tidak langsung menyebarkan; memeriksa sumber, tanggal, konteks, dan bukti; membandingkan dengan sumber tepercaya/resmi; menyampaikan koreksi secara santun bila diperlukan; menjaga privasi serta tidak merendahkan pihak lain.'}
];
const fill=(s,x)=>s.replace(/\{(title|tp)\}/g,(_,k)=>x[k]||'materi');
function build(x){return [
 ...mcqTemplates.map((t,i)=>({id:x.code+'-PG'+(i+1),type:'Pilihan Ganda',level:['Memahami','Menerapkan','Menganalisis','Mengevaluasi','Menerapkan'][i],q:fill(t.q,x),options:t.o,answer:t.a,answerText:t.o[t.a],explanation:t.e,score:1})),
 ...essayTemplates.map((t,i)=>({id:x.code+'-UR'+(i+1),type:'Uraian',level:['Memahami','Menerapkan','Menganalisis'][i],q:fill(t.q,x),answer:t.a,score:5})),
 ...cases.map((t,i)=>({id:x.code+'-KS'+(i+1),type:'Studi Kasus',level:'Menganalisis dan mengevaluasi',q:fill(t.q,x),answer:t.a,score:10}))
 ]}
window.MHRN_BANK_SOAL={version:1,perTP:10,build,types:['Semua','Pilihan Ganda','Uraian','Studi Kasus']};
})();
