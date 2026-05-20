const object = {
    name1: prompt("1-ismni kiriting"),
    age1: prompt("1-yoshni kiriting"),

    name2: prompt("2-ismni kiriting"),
    age2: prompt("2-yoshni kiriting"),

    name3: prompt("3-ismni kiriting"),
    age3: prompt("3-yoshni kiriting"),

    info: function () {
        return `
Пользователь ${this.name1} ваш возраст ${this.age1}
Пользователь ${this.name2} ваш возраст ${this.age2}
ПОльзователь ${this.name3} ваш возраст ${this.age3}
`;
    }
};

console.log(object.info());