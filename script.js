document.addEventListener('DOMContentLoaded', () => {
    const input = document.querySelector('#input');
    const translateBtn = document.querySelector('#translateBtn');
    const output = document.querySelector('#output');
    const email = 'matviygnot@gmail.com'

    async function translateText(){
        const text = input.value.trim();
        const safeText = encodeURIComponent(text)
        const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${email}`;

        const data = await fetch(url);
        const responce = await data.json();
        output.textContent = responce.responseData.translatedText;
        console.log(responce);

    }
    
    translateBtn.addEventListener('click', translateText)



});