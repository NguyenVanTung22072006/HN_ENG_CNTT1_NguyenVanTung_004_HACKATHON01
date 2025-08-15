"use strict";
class Customer {
    constructor(id, name, email, phone) {
        this.id = id,
            this.name = name,
            this.email = email,
            this.phone = phone;
    }
    getDetails() {
        return `Id: ${this.id}, Ten: ${this.name}, Email: ${this.email}, Phone: ${this.phone}`;
    }
}
class Pet {
    constructor(id, type, price, isAvailable) {
        this.id = id,
            this.type = type,
            this.price = price,
            this.isAvailable = isAvailable;
    }
    sell() {
        this.isAvailable = false;
    }
    restock() {
        this.isAvailable = true;
    }
}
class Dog extends Pet {
    calculateTotaIPrice(quantity) {
        return this.price * quantity;
    }
    getSpecialCareInstructions() {
        return ["Dat di dao hang ngay", "Tiem phong dinh ky"];
    }
    getOriginInfo() {
        return "Cho thuan chung, trai nhan giong uy tin";
    }
}
class Cat extends Pet {
    calculateTotaIPrice(quantity) {
        return this.price * quantity;
    }
    getSpecialCareInstructions() {
        return ["Don khay cat thuong xuyen", "Tiem phong dinh ky"];
    }
    getOriginInfo() {
        return "Meo nha lai, than thien";
    }
}
class Bird extends Pet {
    calculateTotaIPrice(quantity) {
        return this.price * quantity;
    }
    getSpecialCareInstructions() {
        return ["Cho an hat va trai cay", "Giu long sach se"];
    }
    getOriginInfo() {
        return "Nhap khau tu vung nhiet doi";
    }
}
class Sale {
    constructor(saleId, customer, pet, quantity, totalPrice) {
        this.saleId = saleId,
            this.customer = customer,
            this.pet = pet,
            this.quantity = quantity,
            this.totalPrice = totalPrice;
    }
    getDetails() {
        return `Id: ${this.saleId}, Khach hang: ${this.customer}, Pet: ${this.pet}, So luong: ${this.quantity}, Tong gia: ${this.totalPrice}`;
    }
}
class PetShop {
    constructor() {
        this.pets = [];
        this.customers = [];
        this.sales = [];
    }
    addPet(pet) {
        this.pets.push(pet);
    }
    addCustomer(id, name, email, phone) {
        const c = new Customer(id, name, email, phone);
        this.customers.push(c);
        return c;
    }
    sellPet(saleId, customerId, petId, quantity, totalPrice) {
        const customer = this.findCustomerById(this.customers, customerId);
        const pet = this.findPetById(this.pets, petId);
        if (!customer || !pet || !pet.isAvailable)
            return null;
        pet.sell();
        const sale = new Sale(saleId, customer, pet, quantity, totalPrice);
        this.sales.push(sale);
        return sale;
    }
    restockPet(petId) {
        const pet = this.findPetById(this.pets, petId);
        if (pet) {
            pet.restock();
        }
    }
    findPetById(collection, id) {
        return collection.find(p => p.id === id);
    }
    findCustomerById(collection, id) {
        return collection.find(c => c.id === id);
    }
    findSaleById(collection, id) {
        return collection.find(s => s.saleId === id);
    }
    listAvailablePets() {
        this.pets.filter(p => p.isAvailable).forEach(p => console.log(`Pet[${p.id}] ${p.type} - Price: ${p.price}`));
    }
    getPetCareInstructions(petId) {
        const pet = this.findPetById(this.pets, petId);
        if (pet) {
            pet.getSpecialCareInstructions();
        }
    }
    getPetOrigin(petId) {
        const pet = this.findPetById(this.pets, petId);
        if (pet) {
            pet.getOriginInfo();
        }
    }
}
let choice = 0;
const shop = new PetShop();
do {
    choice = Number(prompt(`
        1. Them khach hang moi
        2. Them thu cung moi
        3. Ban thu cung
        4. Nhap lai hang
        5. Hien thi danh sach thu con hang
        6. Hien thi danh sach giao dich cua mot khach hang
        7. Tinh va hien thi tong doanh thu
        8. Dem so luong tung loai thu
        9. Tim kiem va hien thi thong tin bang ma dinh danh
        10. Hien thi huong dan cham soc va nguon thu
        11. Thoat chuong trinh
        Moi nhap lua chon: `));
    switch (choice) {
        case 1:
            const name = prompt(`Ten: `);
            const email = prompt(`Email: `);
            const phone = prompt(`So dien thoai:`);
            break;
        case 2:
            const type = String(prompt("Loai (Dog/Cat/Bird): "));
            const price = Number(prompt("Gia: "));
            if (type === "Dog")
                shop.addPet(new Dog("Dog", prompt(price)));
            else if (type === "Cat")
                shop.addPet(new Cat("Cat", price));
            else if (type === "Bird")
                shop.addPet(new Bird("Bird", price));
            break;
        case 3:
            const cid = Number(prompt("ID khach hang: "));
            const pid = Number(prompt("ID thu cung: "));
            const qty = Number(prompt("So luong: "));
            const sale = shop.sellPet(cid, pid, qty);
            console.log(sale ? "Ban thanh cong" : "Khong ban duoc");
            break;
        case 4:
            const pidRestock = Number(prompt("ID thu: "));
            shop.restockPet(pidRestock);
            break;
        case 5:
            shop.listAvailablePets;
            break;
        case 6:
            break;
        case 7:
            break;
        case 8:
            break;
        case 9:
            break;
        case 10:
            const pidInfo = Number(prompt(`Nhap Id thu: `));
            shop.getPetCareInstructions(pidInfo);
            shop.getPetOrigin(pidInfo);
            break;
        case 11:
            prompt("Thoat chuong trinh thanh cong");
        default:
            break;
    }
} while (choice !== 11);
