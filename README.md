- Python ≥ 3.9, Django 4.2, SQLite (по умолчанию)  
- Node.js ≥ 16, React 18

---

## Установка и запуск (2 команды)

1. **Клонируй репозиторий**
```bash
git clone https://github.com/YOUR_GITHUB/skillshare.git
cd skillshare
Запуск backend + frontend

# backend
cd backend
python -m venv venv
venv\Scripts\activate        
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver  

# frontend (в новом терминале)
cd ../frontend
npm install
npm start 

Создай суперпользователя (по желанию):

python manage.py createsuperuser