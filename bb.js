// 1. دالة لجمع رقمين وطباعة النتيجة
function fun(num1, num2) {
  console.log(num1 + num2);
}
fun(10, 20);

// 2. دالة لجمع رقمين وترجع الناتج
function fun1(n1, n2) {
  return n1 + n2;
}
console.log(fun1(7, 8));

// 3. دالة مجهولة تطبع رقم
var my = function (num) {
  console.log(num);
}
my(7);

// 4. دالة داخلية (Closure) تطبع اسم مع نص ثابت
function ss(nu) {
  function mm(b) {
    console.log(b + " " + nu);
  }
  mm("mariam");
}
ss("saeed");

// 5. دالة تأخذ عدد غير محدد من الوسائط وتطبعها كمصفوفة
function ll(...num) {
  console.log(num);
}
ll(1, "mariam", "011111");

// 6. تمرير دالة كوسيط (تم ذكرها لكن لم تُنفذ داخل الدالة)
function nn(funn) {
  funn;
}
nn(ss);

// 7. دالة سهمية تطبع الوسيط
var m = (um) => {
  console.log(um);
}
m(0);

// 8. التعامل مع try/catch/finally
try {
  console.log(z); // متغير غير معرف للتجربة
} catch (error) {
  console.log(error);
} finally {
  console.log("hiiiii");
}

// 9. التعامل مع كائن (Object) وتعديل خصائصه
var obj = {
  fname: "mar",
  age: 18,
};
console.log(obj);
console.log(obj.age);
console.log(obj.fname);

obj.fname = "mariam"; // تعديل خاصية
console.log(obj);

delete obj.age; // حذف خاصية
console.log(obj);

obj.name = "marrr"; // إضافة خاصية جديدة
console.log(obj);

obj.address = {   // خاصية كائن داخل كائن
  city: "banha",
  hhh: "Qlayibia",
};
console.log(obj.address.city);

// 10. نسخ كائن و إضافة دالة له
var obj1 = Object.assign({}, obj);
console.log(obj1);

obj1.mm = function () {
  console.log("hello", obj1.fname);
}
obj1.mm();

// 11. التكرار عبر خصائص الكائن
for (var x in obj) {
  console.log(x, "=", obj[x]);
}

// 12. التعامل مع المصفوفات (Array)
var arr = [1, 9, 6, 5];
console.log(arr);
console.log(arr[2]); // العنصر الثالث
console.log(arr.length);

// إضافة عناصر في آخر المصفوفة
arr.push(8, 4);
console.log(arr);

// حذف آخر عنصر
arr.pop();
console.log(arr);

// إضافة عنصر في بداية المصفوفة
arr.unshift(5);
console.log(arr);

// حذف أول عنصر
arr.shift();
console.log(arr);

// حذف من المنتصف (بدءًا من الفهرس 1 احذف 3 عناصر)
arr.splice(1, 3);
console.log(arr);

// حذف وإضافة عناصر في المنتصف
arr.splice(1, 3, "6", "9", "0");
console.log(arr);

// ترتيب المصفوفة
arr.sort();
console.log(arr);

// عكس ترتيب المصفوفة
arr.reverse();
console.log(arr);

// طباعة كل عنصر باستخدام forEach
arr.forEach(function (item) {
  console.log(item);
});

// فلترة المصفوفة لأخذ العناصر أكبر من 6
var w = arr.filter(function (item) {
  return item > 6;
});
console.log(w);

// 13. كائن جديد وطباعة خصائصه
var car = {
  year: 2018,
  model: 18,
  brand: "LG",
};
console.log(car);

for (var x in car) {
  console.log(x, "=", car[x]);
}

// 14. تعديل كائن عبر دالة (تصحيح الدالة)
function swap(obj) {
  obj.year = 2000;
  obj.model = 15;
  obj.brand = "MC";
}
swap(car);

for (var x in car) {
  console.log(x, "=", car[x]);
}

// 15. كائن مع خصائص داخلية وطباعة خصائصه فقط
var person = {
  fname: "mariam",
  age: 18,
};
person.address = {
  city: "banha",
  gover: "Qlayibia",
};
for (var x in person) {
  console.log(x);
}
console.log(person);

// 16. فرز مصفوفة أعداد ترتيب تصاعدي وطباعة أكبر وأصغر رقم
var arr = [1, 9, 6, 5, 0, 3, 11];
arr.sort(function (a, b) {
  return a - b;
});
console.log(arr);
console.log("max number in array =", arr[arr.length - 1]);
console.log("min number in array =", arr[0]);

// طباعة العناصر بالعكس
for (var i = arr.length - 1; i >= 0; i--) {
  console.log(arr[i]);
}

// 17. آلة حاسبة بسيطة
var w = parseInt(prompt("enter 1st number"));
var u = prompt("enter the operation (+,-,*,/)");
var y = parseInt(prompt("enter 2nd number"));

if (u == '+') console.log("sum = " + (w + y));
else if (u == '-') console.log("sub = " + (w - y));
else if (u == '*') console.log("mul = " + (w * y));
else if (u == '/') console.log("div = " + (w / y));
else console.log("the operation must be (+,-,*,/)");

// 18. تسجيل دخول بسيط
function fun() {
  var waa = prompt("enter username");
  var wa = prompt("enter password");
  if (waa == "admin" && wa == "421$$") console.log("Welcome login success");
  else console.log("wrong");
}
fun();

// 19. مصفوفة من الكائنات
var obj = {
  name: "milk",
  price: "30",
};
var obj1 = {
  name: "cheese",
  price: "50",
};
var obj2 = {
  name: "egg",
  price: "10",
};
var arr = [obj, obj1, obj2];
console.log(arr);

// 20. التحقق من صيغة التاريخ dd-mm-yyyy
var v = prompt("enter your birthday");

function m(v) {
  if (v.length == 10 && v[2] == "-" && v[5] == "-") {
    var parts = v.split("-");
    var day = parseInt(parts[0], 10);
    var month = parseInt(parts[1], 10) - 1;
    var year = parseInt(parts[2], 10);
    if (!isNaN(day) && !isNaN(month) && !isNaN(year)) {
      var date = new Date(year, month, day);
      if (date.getDate() == day && date.getMonth() == month && date.getFullYear() == year) {
        alert("your date is: " + v.toString());
        return;
      }
    }
  }
  alert("wrong Date format");
}
m(v);

// 21. طباعة يوم الأسبوع الحالي
var d = new Date();
var a = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
function myfun(date) {
  return a[date.getDay()];
}
console.log(myfun(d));

// 22. دفتر الهاتف (كود غير مكتمل)
var phonebook = [];
var u = prompt("enter the operation");
if (u == "add") {
  var uu = prompt("enter the name");
  var ua = prompt("enter the phone number");
  var obj = {
    name: uu,
    phonenumber: ua,
  };
  phonebook.push(obj);
  console.log(phonebook);
}
