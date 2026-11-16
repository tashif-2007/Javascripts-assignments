from flask import Flask

app = Flask(__name__)
@app.route('/prime/<number>')
def prime(number):
    number = int(number)

    if number <= 1:
        is_Prime = False

    elif number>1:
        for i in range(2,number):
            if number%i == 0:
                is_Prime = False
                break
        else:
            is_Prime = True

    response = {
        "Number": number,
        "isPrime": is_Prime
    }

    return response

if __name__ == '__main__':
    app.run(
        host='127.0.0.1',
        port=3000,
        use_reloader=True
    )