var test = Number(prompt("Введите баллы за тест (0-50):"));
var homework = Number(prompt("Введите баллы за домашнее задание (0-30):"));
var attendance = Number(prompt("Введите баллы за посещаемость (0-20):"));

if (isNaN(test) || isNaN(homework) || isNaN(attendance)) {
  console.log("Ошибка:нужно вводить только число");
}
else if (
  test < 0 || test > 50 ||
  homework < 0 || homework > 30 ||
  attendance < 0 || attendance > 20
) {
  console.log("Ошибка: введены неверные баллы");
}
else {
  var total = test + homework + attendance;
  var grade = "";
}

    if (total >= 90 && total <= 100) {
        grade = "Отлично";
    }
    else if (total >= 75) {
        grade = "Хорошо";
    }
    else if (total >= 60) {
        grade = "Удовлетворительно";
    }
    else {
        grade = "Неудовлетворительно";
    }

    console.log("Общий балл:", total);
    console.log("Итоговая оценка:", grade);




var numbers = [5, 12, 8, 130, 44, 2, 9];

var sum = 0;
var max = numbers[0];
var min = numbers[0];
var count = 0;

console.log("Числа больше 10:");

for (var i = 0; i < numbers.length; i++) {
    var num = numbers[i];

    if (num > 10) {
        console.log(num);
        count++;
    }

    sum += num;

    if (num > max) {
        max = num;
    }

    if (num < min) {
        min = num;
    }
}

console.log("Сумма всех чисел:", sum);
console.log("Максимальное число:", max);
console.log("Минимальное число:", min);
console.log("Количество чисел больше 10:", count);