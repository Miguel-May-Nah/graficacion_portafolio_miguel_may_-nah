


* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #101827;
    color: #f1f5f9;
    min-height: 100vh;
}

header {
    text-align: center;
    padding: 30px 15px;
    background: #17263c;
    border-bottom: 2px solid #345477;
}

header h1 {
    color: #66c7ff;
    font-size: 30px;
    margin-bottom: 12px;
}

header p {
    color: #cbd5e1;
    font-size: 16px;
}

.contenedor {
    width: 90%;
    max-width: 1100px;
    height: 520px;
    margin: 35px auto;
    overflow: hidden;
    border: 2px solid #345477;
    border-radius: 15px;
    background: #cce5ff;
}

#mi-canvas {
    display: block;
    width: 100%;
    height: 100%;
}

.informacion {
    max-width: 850px;
    margin: 20px auto 40px;
    padding: 25px;
    text-align: center;
    background: #1c2c43;
    border-radius: 12px;
    border: 1px solid #345477;
}

.informacion h2 {
    color: #66c7ff;
    margin-bottom: 15px;
}

.informacion p {
    color: #cbd5e1;
    line-height: 1.7;
    margin-bottom: 10px;
}

footer {
    text-align: center;
    padding: 22px;
    background: #17263c;
    color: #94a3b8;
}

@media (max-width: 600px) {

    header h1 {
        font-size: 23px;
    }

    .contenedor {
        width: 95%;
        height: 400px;
    }

    .informacion {
        width: 95%;
    }
}
