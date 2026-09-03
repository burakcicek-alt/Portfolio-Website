// let x = 10;
// let y = "ahmet";  // Error verir. Tırnak içerisinde yazılması gerekir, mantık python ile aynıdır.
// let z = 5;

// console.log(y);
// console.log(x);
// console.log(x + z);

// const y = 15;
// y = 12;            // Error verir. Const değişkenine zaten yazılmış bir değeri güncellemek için gösterildiği gibi başka değer yazarsan error verir.

// console.log(x);
// console.log(y);

// const değişkeni sabittir, ama let değişebilir. let değişkenine verdiğimiz değeri güncellersek terminal de güncellediğimiz yeni değer yazar.

// Çıkan sonucu terminalde görmen için console.log() kullan. Terminali chrome daki incele butonundan açabilirsin.

//* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Veri tipleri

// string

// let text = "Merhaba Burak!";
// console.log(text);

// number
// let number = 123456;
// console.log(number)

// boolean

// let x = true;
// let y = false;

// let userIsLogin = false;

// null

// let xyz = null;   undefined tan başka, kodu yazan yazılımcı bilerek veriye denk gelen değeri boş yani null bırakır. Null veri tipi tam olarak budur.

// undefined

// let asdf;    Buraya gördüğün gibi eşittir diyerek herhangi bir değer yazmadık, bu yüzden bu veri tipi undefined olur.

//* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Arrays (Diziler)

/*
    push() - pop() - shift() - unshift() - concat() - slice() - splice() - filter() - includes() - indexOf()
*/

// let dizi = [1, 2, 3, 4, 5];

// let varMi = dizi.indexOf(3);

// console.log(varMi);

//* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Koşullar if-else

// let dizi = [15, 16, 17, 18, 19, 20]

// if (dizi.includes(17)) {
//     console.log("Koşul sağlandı!");
// } else {
//     console.log("Koşul sağlanmadı!");
// }

//* ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Temel Matemaitksel Operatörler: +, -, *, /, %, **

// let x = 5;
// let y = 3;
// console.log(x ** y);

// Arttırma ve Azaltma Operatörleri: ++, --

// let sayi = 5;
// sayi--;
// console.log(sayi);

// Atama Operatörleri: +=, -=, *=, /=, %=

// let x = 10;
// x %= 3;
// console.log(x)

//* ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Referans Tipleri

// Object

// let char = {
//     name: "Shadow",
//     price: 479,
//     color: "black",
//     performanceMode: "Overdrive"
// };

// console.log(char.name + " şu an " + char.performanceMode + " modunda!");

// console.log(typeof char); ====> parametrenin tipini öğrenmek adına typeof komutu kullanılır.

// Array

// let characterName = ["Sonic", "Shadow", "Silver", 123, true, null];

// console.log(characterName[1]);

// Functions

// function write() {
//     console.log(char);
//     console.log(characterName);
//     console.log(5 + 10);
// };

// write();

// Fonksiyonu nereye yazdığın değil, nerede çağırdığın önemlidir!

// let arr = [1, 2, 3, 4, 5]

// function yazdir(params) {
//     console.log("merhaba " + params);
// }

// yazdir(arr);

//* ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Döngüler Part 1 - for, forEach

// for yapısı için: for(başlangıç, koşul, artış/azalış) şeklinde işler. Burada matematiksel bir işlem döner.

// let arr = [10, 20, 30]

// for(let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }

// let arr = [10, 20, 30]

// for(let i = 0; i < arr.length; i++) {
//   if (arr[i] == 20) {
//     console.log("20 bulundu!");
//    break;
//    }
// }

// let games = ["Minecraft", "Minecraft Dungeons", "CyberPunk"];

// games.forEach(function(game) {
//     console.log("Sıradaki oyun: " + game);
// });

//* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Döngüler Part 2 - Map, While, Arrow Function

// let notlar = [85, 90, 75];
// notlar.forEach((not) => console.log("Alınan Not: " + not));

// let ornek = () => {
//     console.log("örnek");
// };

// ornek();

// let dizi = ["ahmet", "mehmet", "ali"];

// dizi.forEach((item) => {
//     console.log(item);
// });

// let sayilar = [1,2,3,4];

// let newNumbers = sayilar.map((item) => {
//     return item * 2;
// });

// console.log(newNumbers);

// let yas = 14;

// while(yas <= 20) {
//     console.log(yas);
//     yas += 1;
// }

//* ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Döngüler Part 3 - filter, find

// let dizi = ["elma", "armut", "kiraz", "portakal"];

// const kelime = dizi.filter((word) => word.length >= 5);

// console.log(kelime);

// let dizi = [1,5,10,15,20];

// const numbers = dizi.find((eleman) => eleman > 5);

// console.log(numbers);

// let users = [
//     {id:1, name: "ali"},
//     {id:2, name: "ayşe"},
//     {id:3, name: "mehmet"},
// ];

// const user = users.find((item) => item.name.length > 4);

// console.log(user);

//* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

//JavaScript Object ve Array Destructuring

// Object Destructuring

// let user = {
//   name: "burak",
//   age: 17,
//   isLogin: true,
//   skills: ["HTML", "CSS", "JavaScript"],
//   color: "blue",
//   user2: {
//     name: "ahmet",
//     age: 15,
//   },
// };

// let {
//   user2: { age, name },
// } = user;

// console.log(age, name);


//Array Destructuring

// let numbers = [1,2,3,4,5,6];

// const [a, b, ...rest] = numbers;  //* Ne yazarsan yaz, dizideki elemanları sırasıyla alır. Yazımı bu şekildedir, a ve be yerine istediğin bir şey yazabilirsin. Sonuçta sırasına göre alır.

// console.log(a, b);
// console.log(rest);


// Bonus: Karmaşık Yapıda Destructuring

// const developer = {
//     name: "Sivil Coder",
//     age: 22,
//     skills: ["HTML", "CSS", "JS"]
// };

// function showProfile({ name, skills }) {
//     console.log(`Developer Adı: ${name}`);
//     skills.forEach(skill => console.log(`Bildiği Teknoloji: ${skill}`));
// }

// showProfile(developer);


// const projects = [
// {id: 1, title: "First Website", status: "Durduruldu"},
// {id: 2, title: "JavaScript Grand Project", status: "Devam Ediyor"}
// ];

// for (const { title, status } of projects) {
//     console.log(`Proje Adı: ${title} - Durumu: ${status}`);
// }


//* ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Spread Operatörü

//* a. Dizi Üzerinde Gösterimi


// let orgArray = [1,2,3];

// let copyArray = [...orgArray];

// console.log(orgArray);
// console.log(copyArray);
// console.log(orgArray == copyArray);   //* İki dizinin çıktısı aynı olsa dahi birbirlerine eşit değillerdir!


// let arr1 = [1,2,3];
// let arr2 = [5,6,7,8,9,10];

// let newArr = [...arr1, ...arr2, 100, 101];

// console.log(newArr);


// Bonus: Spread Operatörü Basic


// const word = "merhaba";
// const letters = [...word];

// console.log(letters);    //* Çıktı: Ayrı ayrı her harfine değinecek şekilde merhaba yazısı. Ayrıca bu kullanım string için kullanımdır.


//* b. Obje Üzerinde Gösterimi

// const user = {
//     name: "Ali",
// };

// const user2 = {
//     age: 25,
// };

// const newUser = { ...user, ...user2 };

// console.log(newUser);


//* ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

