
let store = {


    data: {
        postsItems: [
            { name: "Брюс Бенер", photo: "../../../../img/bener.jpg", text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, modi.", id: 1, likes: 5 },
            { name: "Стив Роджэрс", photo: "../../../../img/Steve.jpg", text: "Lorem ips. Doloremque, modi.", id: 2, likes: 25 },
            { name: "Клинт Бартон", photo: "../../../../img/Clint.jpg", text: "hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhfhdfhdhfjdhjfjdhfjddfdfdfLorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, modi.", id: 3, likes: 50 },
        ],

        dialogNames: [
            { name: "Питер Паркер", id: 1, photo: "../../../../img/spiderman.jpg" },
            { name: "Тор Одинсон", id: 2, photo: "../../../../img/tor.webp" },
            { name: "Брюс Бенер", id: 3, photo: "../../../../img/bener.jpg" },
            { name: "Стиф Роджерс", id: 4, photo: "../../../../img/Steve.jpg" },
        ],

        dialogMessages: [
            { message: "ФФФLorem ipsum dolor sit amet.АААА", id: 1 },
            { message: "ФФФrgdffhghfhfhfhhfhfhfLorem ipsum dolor sit amet.АААА", id: 2 },
            { message: "ФФФLorem ipsum", id: 3 },
            { message: "ФФФLorem ipsumпыппыоапыапоыоаоы", id: 4 },
        ],

        profileData: [
            {
                name: "Тони старк",
                photo: "../../../../img/tony.jpg",
                dateBirth: "17.04.1970",
                hobby: "Технологии, спорт, космос",
                description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consequuntur sunt temporibus repudiandae! Nesciunt quasi, voluptatum provident id nihil, voluptatibus reiciendis dignissimos nam veniam laborum, est natus vitae ex eum ipsa.",
            }
        ],

        friendsData: [
            { name: "Питер Паркер", id: 1, photo: "../../../../img/spiderman.jpg", online: "день назад" },
            { name: "Тор Одинсон", id: 2, photo: "../../../../img/tor.webp", online: "2 дня назад" },
            { name: "Брюс Бенер", id: 3, photo: "../../../../img/bener.jpg", online: "1 час назад" },
            { name: "Стиф Роджерс", id: 4, photo: "../../../../img/Steve.jpg", online: "online" },
            { name: "Стивен Стрендж", id: 4, photo: "../../../../img/Doctor.jpg", online: "online" },
            { name: "Клинт Бартон", id: 4, photo: "../../../../img/clint.jpg", online: "8 дней назад" },
            { name: "Скот Ленг", id: 4, photo: "../../../../img/Human.jpg", online: "3 минуты назад" },
        ],

        popularsData: [
            { title: "первый тизер и постеры", photo: "../../../../img/MilesMorales.webp", text: "«Меня зовут Майлз Моралес» — первый тизер и постеры анимационного фильма «Человек-паук: За пределами вселенной»", auther: "bewareofgod", date: "5 дек", likes: "45" },
            { title: "Marvel's Wolverine получила крупный апдейт", photo: "../../../../img/Marvel'sWolverine.webp", text: "Marvel's Wolverine получила крупный апдейт — с режимом пермасмерти, рядом испытаний и улучшенной «боёвкой» Также появились возможность избавиться от иконок взаимодействия с окружением и отключить отображение повреждений на костюме Логана.", auther: "bewareofgod", date: "4 дек", likes: "32" },
            { title: "трейлер Marvel's Iron Man", photo: "../../../../img/Marvel'sIronMan.webp", text: "Шрайер: EA собиралась показать трейлер Marvel's Iron Man на The Game Awards 2026 — планы изменили после утечки Впрочем, компания готовит ещё один крупный анонс для церемонии.", auther: "DMa", date: "4 дек", likes: "125" },
            { title: "первый тизер и постеры", photo: "../../../../img/MilesMorales.webp", text: "«Меня зовут Майлз Моралес» — первый тизер и постеры анимационного фильма «Человек-паук: За пределами вселенной»", auther: "bewareofgod", date: "5 дек", likes: "45" },
        ],

        inputPostText: "",
        inputHeadText: "",

    },


    dispatch(action) {
        if (action.type === "ON-HEADER-CHANGE") {
            this.data.inputHeadText = action.text
            this.reRenderSite(this.data)
            console.log(this.data)
        }
        else if (action.type === "ON-POST-CHANGE") {
            this.data.inputPostText = action.text
            this.reRenderSite(this.data)
            console.log(this.data)
        }
        else if (action.type === "ADD-POST") {
            let newPost = {
                name: "Тони Старк",
                photo: "../../../../img/tony.jpg",
                text: action.text,
                id: this.data.postsItems.length + 1,
                likes: 0,
            }
            this.data.postsItems.unshift(newPost)
            this.reRenderSite(this.data)
            console.log(this.data.postsItems)
        }
    },

    Subscribe(observer) {
        this.reRenderSite = observer
    },

    reRenderSite() {

    }
}
export default store