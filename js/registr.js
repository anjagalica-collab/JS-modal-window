// Example starter JavaScript for відключення відправки форм, якщо в них є недопустимі поля.
//Щоб запрацювала треба підключити вище скріпт bootstrap.js
(()=>{ //тут оголошується анонімна функція,яка є закритою для іншого коду
    'use strict'//вказуємо,що буде строгий режим(стандарт нового JS)-підтримує веб-браузер

    //фото яке знаходиться у модальному вікні:
    const imgCrop = document.getElementById("imgCrop");
    //цей рядок відповідає за саму модалку і її малювання
    const exampleModal = document.getElementById("exampleModal");
    //сам кропер,який буде обрізати вікно:
    var cropper = null
    //налаштовуємо подію,якщо вікно намалювалося.Нам потрібно відкрити редактор для коду

    if (exampleModal) {//якщо вікно існує,тоді ми починаємо прив'язувати подію
        exampleModal.addEventListener('shown.bs.modal', event => { //show.bs.modal виникає до відображення вікна,
            // тому пишемо shown
            //тепер тут ми активуємо кропер,який був null,щоб працювати з ним
            cropper=new Cropper(imgCrop, {
                aspectRatio: 1/1, //квадрат кропера 1:1
                viewMode: 1,//зображення кропера не виходить за межі самого фото
                responsive: true,   //щоб фото не вилазило за межі модального вікна
                restore: false,//щоб фото не вилазило за межі модального вікна
                rotatable: true
            });
            document.getElementById('rotate-left').addEventListener('click', function () {
                cropper.rotate(-90);//кнопка повернути вліво
            });

            document.getElementById('rotate-right').addEventListener('click', function () {
                cropper.rotate(90);//кнопка повернути вправо
            });
            console.log("Модальне вікно відобразилось");
        })
        exampleModal.addEventListener('hidden.bs.modal', event => {
            if (cropper) {
                cropper.destroy();
                cropper = null;
                imgCrop.src = "";
                console.log("Модальне вікно закрилось, кроппер нищено");
            }
        });
    }


    //Щоб при відкритті вікна вибору фото можно було б вибрати і додати фото:
    //шукаю інпут через id="file". .-це пошук по класу, #-по id
    const file=document.querySelector('#file')
    //querySelector шукає елементи #file на html-торінці

    //виводимо файл на консоль який ми обрали.Але поки що на самій сторінці воно не змінилось
    //'change'якщо файл вже обраний
    file.addEventListener('change', (e)=>{
        //знайшли на сайті cropper -> дивитись код->Ctrl+f подію onchange
        var files = e.target.files;
        console.log("Select file", e.target.files)
        if (files && files.length) {//Перевірка наявності файлу
            const file = files[0]; //Отримання першого файлу
            if (/^image\/\w+/.test(file.type)) {//перевіряємо чи додали файл-фото,а не текст наприклад
                //const avatarView=document.querySelector('#avatarView');//Пошук елемента на сторінці
                // src вказує на фотографію на яку вказує #avatarView.
                //Коментуємо,бо відображати треба те фото,що було обрізане вже
                //avatarView.src змінює адресу фотографії
                //avatarView.src=URL.createObjectURL(file);
                // створюэмо з фото обёэкт урл,щоб фото выдображалось на сторінці
                //Щоб в модалцы відобразити фото яке потрібно-> url
                imgCrop.src = URL.createObjectURL(file);
                //потрібно також відобразити модальне вікно бутстрап
                //const exampleModal = document.getElementById("exampleModal");
                const myModal = new bootstrap.Modal(exampleModal)
                myModal.show();
            }
            else{
                alert("Оберіть файл фото.Невірний формат!")
            }
        }

        else {
            alert("Ви не обрали жодного файлу!")
        }
    });

    // Fetch all the forms we want to apply custom Bootstrap validation styles to
    const forms = document.querySelectorAll('.needs-validation')//шукаємо елемент із класом .needs-validation
    //таких елементів із класом .needs-validation може бути багато

    //Цей JavaScript-код відповідає за валідацію (перевірку) форм на сайті та перехоплення їхнього відправлення,
    // щоб обробити дані без перезавантаження сторінки.
    //Перебираємо всі елементи масиву
    //елементи масиву містят у собі form-до цього елементу прив'язуємо обробку події submit-коли
    // натискаємо Реєстрація користувача
    Array.from(forms).forEach(form => { //Перебір усіх форм на сторінці
        form.addEventListener('submit', event => { //Прослуховування події відправки
            if (!form.checkValidity()) {//викликаємо checkValidity для submit і воно саме робить валідацію
                event.preventDefault()//але якщо форма не валідна,то зупиняємо роботу form
                event.stopPropagation()//і відміняємо всі інщі події
            }
            else{ //Якщо форма заповнена ПРАВИЛЬНО
                //Якщо помилок немає, код знову зупиняє стандартне відправлення (preventDefault),
                // щоб обробити дані вручну всередині браузера.
                event.preventDefault();//тут я перехоплюю роботу форми і хочу подивитися дані форми
                const firstName=form.elements['firstName'].value;//з форми отримую значення firstName
                const lastName=form.elements['lastName'].value;
                const email=form.elements['e-mail'].value;
                const password=form.elements['password'].value;
                //Щоб сервер отримав дані обраного фото з інпуту:
                const image=form.elements['file'].files[0];
                const strInfo="ПІБ: "+firstName+" "+lastName+" "+email+" "+password;
                //Коли ми збираємо дані на сервер,ми маємо знати як сервер буде їх приймати,
                // бо якщо невірно вказати дані ,ТО НЕ ВИЙДЕ
                //p-32 е наш тестовий сервер
                //http://p-32-native.itstep.click/swagger/index.html
                //це для тестування чи працює сервер і розуміння того які данні мають передаватися на сервер
                //на JS є спеціальні бібліотеки для відправки запитів на сервер:
                //новий вбудований спосіб fetch
                //axios-бібліотека,яка більш продвинута та має високе usability
                //робимо об'єкт щоб об'єднати всі данні для сервера
                const model={
                    firstName:firstName,
                    lastName:lastName,
                    email:email,
                    password:password,
                    imageFile:image
                }
                console.log("data & server",model)

                alert(strInfo);
                console.log("Усе добре! Я тут працюю");
            }

            form.classList.add('was-validated')//відображаємо помилки по валідації по формі
            //цей клас змусить браузер підсвітити правильні поля зеленим кольором, а поля з помилками — червоним.
        }, false)
    })
})() //тут ми викликаємо анонімну функцію,щоб код запистився в JS