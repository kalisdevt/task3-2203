const sendBtn = document.getElementById('sendBtn');
const fio = document.getElementById('fio');
const phoneNumber = document.getElementById('phoneNumber');
const email = document.getElementById('email');
const birthDate = document.getElementById('birthDate');
const sex = document.getElementsByName('sex');
const favouriteLangs = document.getElementById('favouriteLangs');
const biography = document.getElementById('biography');
const successContract = document.getElementById('successContract');
const alertBanner = document.getElementById('alert');

sendBtn.addEventListener('click', async () => {
    alertBanner.classList.add('d-none');
    alertBanner.innerHTML = '';

    let langs = [];
    let sexValue = null;

    for (let i = 0; i < favouriteLangs.length; i++) {
        if (favouriteLangs[i].selected) langs.push(favouriteLangs[i].value);
    }


    if (!successContract.checked) {
        alertBanner.innerHTML = 'Отметьте галочкой, что Вы ознакомились с контрактом'
        alertBanner.classList.remove('d-none');
        return;
    }

    if (fio.value.trim().length === 0 || phoneNumber.value.trim().length === 0 || email.value.trim().length === 0 || birthDate.value.trim().length === 0 || biography.value.trim().length === 0 || phoneNumber.value.trim().replace('+7', '').length !== 10) {
        alertBanner.innerHTML = 'Заполните все поля'
        alertBanner.classList.remove('d-none');
        return;
    }

    if (!sex[0].checked && !sex[1].checked) {
        alertBanner.innerHTML = 'Необходимо выбрать пол'
        alertBanner.classList.remove('d-none');
        return;
    }

    if (sex[0].checked) sexValue = 'male';
    else sexValue = 'female';

    const payload = {
        fio: fio.value,
        phone_number: phoneNumber.value,
        email: email.value,
        birth_date: birthDate.value,
        sex: sexValue,
        favourite_langs: langs,
        biography: biography.value
    };

    await axios.post('http://localhost:6854/send-form', payload)
    .then(res => {
        if (res.data.message == 'SUCCESS') {
            alertBanner.innerHTML = 'Данные успешно отправлены в базу';
            alertBanner.classList.remove('alert-danger');
            alertBanner.classList.add('alert-success');
            alertBanner.classList.remove('d-none');
            return;
        } 
    })
    .catch(err => {
        console.log(err);
        alertBanner.innerHTML = 'Ошибка при отправке данных в базу'
        alertBanner.classList.remove('d-none');
        return;
    });
});