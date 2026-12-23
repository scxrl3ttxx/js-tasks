// ამოცანა 1
{
  let n = Number(prompt("შეიყვანეთ რიცხვი:"));
  let sum = 0;

  for (let i = 1; i <= n; i++) {
    sum += i;
  }

  console.log(sum);
}

// ამოცანა 2
{
  for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
      console.log(i + " - ლუწი");
    } else {
      console.log(i + " - კენტი");
    }
  }
}

// ამოცანა 3
{
  const num = Number(prompt("შეიყვანეთ რიცხვი:"));

  for (let i = 1; i <= 10; i++) {
    console.log(num * i);
  }
}

// ამოცანა 4
{
  let num = Number(prompt("შეიყვანეთ რიცხვი:"));

  while (num >= 0) {
    console.log(num);
    num--;
  }

  console.log("დასრულდა!");
}

// ამოცანა 5
{
  let fruits = ["Apple", "Banana", "Orange", "Kiwi", "Mango"];

  console.log(fruits.length);
  console.log(fruits[0]);
  console.log(fruits[fruits.length - 1]);

  for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
  }
}

// ამოცანა 6
{
  let numbers = [12, 5, 8, 20, 3];

  numbers.push(10);
  numbers.unshift(1);
  console.log(numbers);

  numbers.pop();
  numbers.shift();
  console.log(numbers.includes(20));
  console.log(numbers);
}

// ამოცანა 7
{
  let numbers = [4, 15, 22, 7, 30, 11, 8, 19];
  let evenCount = 0;
  let oddCount = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
      evenCount++;
    } else {
      oddCount++;
    }
  }

  console.log("ლუწი რიცხვების რაოდენობა: " + evenCount);
  console.log("კენტი რიცხვების რაოდენობა: " + oddCount);
}

// ამოცანა 8
{
  let numbers = [5, -3, 0, 12, -8, 0, 7, -1];
  let positiveCount = 0;
  let negativeCount = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 0) {
      positiveCount++;
    } else if (numbers[i] < 0) {
      negativeCount++;
    }
  }

  console.log("დადებითი რიცხვების რაოდენობა: " + positiveCount);
  console.log("უარყოფითი რიცხვების რაოდენობა: " + negativeCount);
}

// ამოცანა 9
{
  let prices = [25, 40, 15, 60, 35];
  let sum = 0;

  for (let i = 0; i < prices.length; i++) {
    sum += prices[i];
  }

  let average = sum / prices.length;

  console.log("ჯამი: " + sum);
  console.log("საშუალო არითმეტიკული: " + average);

  if (sum > 150) {
    console.log("ძვირია");
  } else {
    console.log("მისაღები ფასია");
  }
}

// ამოცანა 10
{
  let students = ["Ana", "Giorgi", "Nika", "Mari", "Luka"];
  let name = prompt("შეიყვანეთ სახელი:");

  if (students.includes(name)) {
    console.log("სტუდენტი მოიძებნა");
  } else {
    console.log("სტუდენტი ვერ მოიძებნა");
  }
}

// ამოცანა 11
{
  let groupA = ["Ana", "Nika", "Luka"];
  let groupB = ["Mari", "Giorgi", "Saba"];

  let allStudents = groupA.concat(groupB);
  console.log(allStudents);

  for (let i = 0; i < allStudents.length; i++) {
    console.log(allStudents[i]);
  }

  console.log(allStudents.join(","));
}

// ამოცანა 12
{
  let colors = ["Red", "Green", "Blue", "Yellow", "Black", "White"];

  let firstThree = colors.slice(0, 3);
  let lastTwo = colors.slice(-2);

  console.log("პირველი სამი ფერი:", firstThree);
  console.log("ბოლო ორი ფერი:", lastTwo);

  colors.splice(1, 2, "Purple");

  console.log("საბოლოო მასივი:", colors);
}

