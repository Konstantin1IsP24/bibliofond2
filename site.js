document.addEventListener("DOMContentLoaded", function () {
    var form = document.forms["orderForm"] || document.forms[0];
    if (!form) {
        return;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        var formData = new FormData(form);
        var entries = Object.fromEntries(formData.entries());
        console.log("Данные формы выдачи книги:", entries);

        var reader = (entries.reader || "").trim();
        var copies = Number(entries.copies);
        var returnDate = (entries.returnDate || "").trim();

        if (reader.length < 3) {
            if (window.Swal) {
                Swal.fire({
                    icon: "error",
                    title: "Ошибка ввода",
                    text: "Укажите ФИО читателя или номер билета (не менее 3 символов)."
                });
            } else {
                alert("Ошибка ввода: укажите ФИО читателя или номер билета.");
            }
            return;
        }

        if (!Number.isInteger(copies) || copies < 1 || copies > 5) {
            if (window.Swal) {
                Swal.fire({
                    icon: "error",
                    title: "Некорректное количество",
                    text: "Количество экземпляров должно быть целым числом от 1 до 5."
                });
            } else {
                alert("Некорректное количество экземпляров.");
            }
            return;
        }

        if (!returnDate) {
            if (window.Swal) {
                Swal.fire({
                    icon: "error",
                    title: "Не указана дата",
                    text: "Выберите планируемую дату возврата книги."
                });
            } else {
                alert("Выберите дату возврата книги.");
            }
            return;
        }

        if (window.Swal) {
            Swal.fire({
                icon: "success",
                title: "Заявка оформлена",
                html:
                    "Издание: <b>" + entries.book + "</b><br>" +
                    "Читатель: <b>" + reader + "</b><br>" +
                    "Экземпляров: <b>" + copies + "</b><br>" +
                    "Дата возврата: <b>" + returnDate + "</b>"
            });
        } else {
            alert("Заявка на выдачу книги оформлена.");
        }
    });
});
