// ========== 1. Получаем ссылки на элементы страницы ==========
        const chatContainer = document.getElementById('msg-container'); // Контейнер для сообщений
        const userInput = document.getElementById('send-input');         // Поле ввода текста
        const sendButton = document.getElementById('sendButton');       // Кнопка отправки

        // ========== 2. База ответов бота (объект с ключевыми словами) ==========
        // Если пользователь написал что-то, содержащее эти слова, бот даст соответствующий ответ
        const botResponses = {
            'привет': 'Здравствуйте! Чем я могу вам помочь?',
            'как дела': 'У меня всё отлично, спасибо! А у вас?',
            'пока': 'До свидания! Буду ждать вас снова.',
            'спасибо': 'Пожалуйста! Обращайтесь ещё.',
            'как тебя зовут': 'Меня зовут Бот. А как  зовут вас?',
            'что делаешь': 'Я здесь, чтобы общаться с вами!',
            'пошел ты': 'сам иди я просто бот ',
            
            'угадай кто я': 'ну явно не преподаватель раз это пишешь',
            'помощь': 'Я могу отвечать на простые вопросы. Попробуйте написать "привет" или "как дела"',
            'кто ты': 'Я простой чат-бот, созданный для демонстрации работы JavaScript.'
        };


        
        // ========== 3. Функция для добавления сообщения в чат ==========
        // type - 'user' или 'bot'
        // text - текст сообщения
        function addMessage(type, text) {
            // Создаем новый элемент <div>
            const messageDiv = document.createElement('div');
            
            // Добавляем базовый класс 'message'
            // messageDiv.classList.add('message');
            
            // В зависимости от типа добавляем специфический класс
            if (type === 'user') {
                messageDiv.classList.add('user');
            } else {
                messageDiv.classList.add('bot');
            }
            
            // Вставляем текст в элемент
            messageDiv.textContent = text;
            
            // Добавляем созданное сообщение в контейнер чата
            chatContainer.appendChild(messageDiv);
            
            // Автоматически прокручиваем чат вниз, чтобы было видно новое сообщение
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }

        // ========== 4. Функция для получения ответа от бота ==========
        function getBotResponse(userText) {
            // Приводим текст пользователя к нижнему регистру для удобства сравнения
            const lowerCaseText = userText.toLowerCase();
            
            // Перебираем все ключевые слова из объекта botResponses
            for (let keyword in botResponses) {
                // Если текст пользователя включает ключевое слово
                if (lowerCaseText.includes(keyword)) {
                    return botResponses[keyword]; // Возвращаем соответствующий ответ
                }
            }
            
            // Если ни одно ключевое слово не найдено, возвращаем стандартный ответ
            return "Извините, я не совсем понял ваш вопрос. Попробуйте написать 'помощь'.";
        }

        // ========== 5. Основная функция обработки отправки сообщения ==========
        function handleSendMessage() {
            // Получаем текст из поля ввода и удаляем лишние пробелы по краям
            const userText = userInput.value.trim();
            
            // Проверяем, не пустое ли сообщение
            if (userText === '') {
                alert('Пожалуйста, введите сообщение!'); // Если пусто - показываем предупреждение
                return; // Прерываем выполнение функции
            }
            
            // Шаг 1: Выводим сообщение пользователя в чат
            addMessage('user', userText);
            
            // Шаг 2: Очищаем поле ввода
            userInput.value = '';
            
            // Шаг 3: Получаем ответ от бота
            const botReply = getBotResponse(userText);
            
            // Шаг 4: Выводим ответ бота (с небольшой задержкой, как будто бот "думает")
            setTimeout(() => {
                addMessage('bot', botReply);
            }, 500); // Задержка 500 миллисекунд



        }

        // ========== 6. Навешиваем обработчики событий ==========
        
        // Обработчик клика по кнопке
        sendButton.addEventListener('click', handleSendMessage);
        
        // Обработчик нажатия клавиши Enter в поле ввода
        userInput.addEventListener('keypress', function(event) {
            // Если нажатая клавиша - Enter
            if (event.key === 'Enter') {
                // Отменяем стандартное поведение (например, отправку формы)
                event.preventDefault();
                // Вызываем функцию отправки сообщения
                handleSendMessage();
            }
        });

        // Небольшое приветственное сообщение от бота при загрузке страницы
        window.addEventListener('load', function() {
            addMessage('bot', 'Привет! Я бот. Напишите что-нибудь...');
        });