# Backend Project

Bu proje, Node.js ve Express.js kullanılarak geliştirilmiş bir backend uygulamasıdır. Projede API endpointleri üzerinden veri işlemleri, filtreleme ve loglama işlemleri gerçekleştirilmektedir.

## Gereksinimler

Projeyi çalıştırmadan önce bilgisayarınızda aşağıdakilerin kurulu olması gerekir:

- [Node.js](https://nodejs.org/)
- npm (Node.js ile birlikte gelir)

## Kurulum

1. Projeyi bilgisayarınıza indirin veya klonlayın.
2. Terminali açarak projenin `src` klasörüne geçin:

   ```bash
   cd .\src\
   ```

3. Express.js paketini yükleyin:

   ```bash
   npm install express
   ```

## Projeyi Çalıştırma

Terminalin `src` klasöründe olduğundan emin olduktan sonra aşağıdaki komutla sunucuyu başlatın:

```bash
node server.js
```

Sunucu başlatıldığında uygulama localhost üzerinden çalışmaya başlayacaktır. Kullanılacak localhost adresi ve port bilgisi, proje yapılandırmasına göre burada belirtilecektir.

## 📁 Proje Klasör Yapısı

```text
Görev ve Proje Yönetim Sistemi/
│
├── src/
│   ├── server.js
│   ├── app.js
│   ├── routes/
│   ├── middleware/
│   └── utils/
│   └── logs/
│
├── images/
│   ├── postman-get.png
│   ├── postman-post.png
│   └── logging.png
│
├── data/
│   ├── taskmanager.json
├── README.md
└── package.json
```

## API Endpointleri

Bu bölümde projede bulunan endpointler, HTTP metotları, kullanım amaçları ve Postman test örnekleri açıklanacaktır.

> Postman endpoint ve test ekran görüntüleri eklendikten sonra bu bölüm gerçek endpointlere göre doldurulacaktır.

## Loglama

Projedeki loglama işlemleri sonucunda oluşturulan kayıtlar, proje içerisindeki `log` klasöründe saklanır.

Log kayıtları JSON formatında tutulur. Böylece gerçekleştirilen işlemlere ait kayıtlar yapılandırılmış bir formatta incelenebilir.

## Kullanım Notları

- Komutları çalıştırmadan önce terminalin `src` klasöründe bulunduğundan emin olun.
- Express.js bağımlılığını proje ilk kez kurulurken yükleyin.
- Sunucuyu başlatmak için `node server.js` komutunu kullanın.
