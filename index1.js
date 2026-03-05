class Figure {
    getArea() {
        return 0; // Базовый метод, возвращает 0
    }
}

class Circle extends Figure {
    constructor(radius) {
        super(); // Вызов конструктора родителя
        this.radius = radius;
    }

    // Переопределенный метод
    getArea() {
        return Math.PI * this.radius ** 2;
    }
}

// Тестирование
const circle = new Circle(5);
console.log("Задача 1:", circle.getArea());



class Transport {
    constructor(brand, year) {
        this.brand = brand;
        this.year = year;
    }

    getInfo() {
        return `${this.brand} (${this.year})`;
    }
}

class Car extends Transport {
    constructor(brand, year, doors) {
        super(brand, year);
        this.doors = doors;
    }

    // Переопределенный метод
    getInfo() {
        return `${super.getInfo()}, Автомобиль, Дверей: ${this.doors}`;
    }
}

class Bike extends Transport {
    constructor(brand, year, type) {
        super(brand, year);
        this.type = type; // Тип велосипеда (горный, городской и т.д.)
    }

    // Переопределенный метод
    getInfo() {
        return `${super.getInfo()}, Велосипед, Тип: ${this.type}`;
    }
}

// Тестирование
const car = new Car("Toyota", 2020, 4);
const bike = new Bike("Trek", 2022, "Горный");
console.log("Задача 2:", car.getInfo());
console.log("Задача 2:", bike.getInfo());



class Employee {
    constructor(name) {
        this.name = name;
    }

    calculateSalary() {
        return 0;
    }
}

class Manager extends Employee {
    constructor(name, baseSalary, bonus) {
        super(name);
        this.baseSalary = baseSalary;
        this.bonus = bonus;
    }

    calculateSalary() {
        return this.baseSalary + this.bonus;
    }
}

class Developer extends Employee {
    constructor(name, hourlyRate, hoursWorked) {
        super(name);
        this.hourlyRate = hourlyRate;
        this.hoursWorked = hoursWorked;
    }

    calculateSalary() {
        return this.hourlyRate * this.hoursWorked;
    }
}

// Тестирование
const manager = new Manager("Анна", 50000, 10000);
const developer = new Developer("Иван", 500, 160);
console.log("Задача 3: Менеджер", manager.calculateSalary());
console.log("Задача 3: Разработчик", developer.calculateSalary());



class Animal {
    constructor(name) {
        this.name = name;
    }

    sound() {
        return "Какой-то звук";
    }
}

class Cat extends Animal {
    constructor(name) {
        super(name);
    }

    sound() {
        return "Мяу!";
    }
}

class Dog extends Animal {
    constructor(name) {
        super(name);
    }

    sound() {
        return "Гав!";
    }
}

class Cow extends Animal {
    constructor(name) {
        super(name);
    }

    sound() {
        return "Муу!";
    }
}

// Тестирование
const cat = new Cat("Барсик");
const dog = new Dog("Шарик");
const cow = new Cow("Зорька");
console.log("Задача 4:", cat.name, "говорит", cat.sound());
console.log("Задача 4:", dog.name, "говорит", dog.sound());
console.log("Задача 4:", cow.name, "говорит", cow.sound());




class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }

    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}

class Square extends Rectangle {
    constructor(side) {
        super(side, side);
    }

    // Переопределенный метод
    getArea() {
        console.log("Вычисляем площадь квадрата:");
        return super.getArea();
    }
}

// Тестирование
const rectangle = new Rectangle(4, 5);
const square = new Square(4);
console.log("Задача 5: Прямоугольник (4x5) - Площадь:", rectangle.getArea(), "Периметр:", rectangle.getPerimeter());
console.log("Задача 5: Квадрат (4x4) - Площадь:", square.getArea(), "Периметр:", square.getPerimeter());




class Book {
    constructor(title, author, pages) {
        this.title = title;
        this.author = author;
        this.pages = pages;
    }

    getDescription() {
        return `"${this.title}" автора ${this.author}, ${this.pages} стр.`;
    }
}

class Fiction extends Book {
    constructor(title, author, pages, genre) {
        super(title, author, pages);
        this.genre = genre; // Жанр (фэнтези, детектив и т.д.)
    }

    getDescription() {
        return `${super.getDescription()}, Жанр: ${this.genre} (Художественная литература)`;
    }
}

class NonFiction extends Book {
    constructor(title, author, pages, subject) {
        super(title, author, pages);
        this.subject = subject; // Тематика (история, наука и т.д.)
    }

    getDescription() {
        return `${super.getDescription()}, Тема: ${this.subject} (Нехудожественная литература)`;
    }
}

// Тестирование
const fiction = new Fiction("Гарри Поттер", "Дж. Роулинг", 400, "Фэнтези");
const nonFiction = new NonFiction("Краткая история времени", "С. Хокинг", 250, "Наука");
console.log("Задача 6:", fiction.getDescription());
console.log("Задача 6:", nonFiction.getDescription());




class Product {
    constructor(name, basePrice) {
        this.name = name;
        this.basePrice = basePrice;
    }

    getPrice() {
        return this.basePrice;
    }
}

class DiscountedProduct extends Product {
    constructor(name, basePrice, discountPercent) {
        super(name, basePrice);
        this.discountPercent = discountPercent;
    }

    getPrice() {
        return this.basePrice * (1 - this.discountPercent / 100);
    }
}

class PremiumProduct extends Product {
    constructor(name, basePrice, premiumMultiplier) {
        super(name, basePrice);
        this.premiumMultiplier = premiumMultiplier; // Коэффициент наценки
    }

    getPrice() {
        return this.basePrice * this.premiumMultiplier;
    }
}

// Тестирование
const regular = new Product("Футболка", 1000);
const discounted = new DiscountedProduct("Футболка со скидкой", 1000, 20);
const premium = new PremiumProduct("Премиум футболка", 1000, 1.5);
console.log("Задача 7: Обычный товар", regular.getPrice());
console.log("Задача 7: Со скидкой", discounted.getPrice());
console.log("Задача 7: Премиум", premium.getPrice());




class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        return `Меня зовут ${this.name}, мне ${this.age} лет.`;
    }
}

class Student extends Person {
    constructor(name, age, grade, studentId) {
        super(name, age);
        this.grade = grade; // Класс/курс
        this.studentId = studentId;
    }

    study() {
        return `${this.name} учится в ${this.grade} классе.`;
    }

    introduce() {
        return `${super.introduce()} Я студент с ID: ${this.studentId}.`;
    }
}

class Teacher extends Person {
    constructor(name, age, subject, salary) {
        super(name, age);
        this.subject = subject; // Предмет
        this.salary = salary;
    }

    teach() {
        return `${this.name} преподает предмет "${this.subject}".`;
    }

    introduce() {
        return `${super.introduce()} Я учитель по предмету "${this.subject}".`;
    }
}

// Тестирование
const student = new Student("Петр", 15, 9, "ST12345");
const teacher = new Teacher("Мария Ивановна", 35, "Математика", 50000);
console.log("Задача 8:", student.introduce());
console.log("Задача 8:", student.study());
console.log("Задача 8:", teacher.introduce());
console.log("Задача 8:", teacher.teach());










