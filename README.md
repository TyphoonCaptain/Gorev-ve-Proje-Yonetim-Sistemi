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
│   └── ...
│
├── data/
│   ├── taskmanager.json
├── README.md
└── package.json
```

## API Endpointleri

### 1. GET - Görevleri Listeleme

Tüm görevleri listelemek için kullanılır.

**Endpoint:**
`GET /api/tasks/`

**Postman Testi:**

![GET Tasks](./images/postman-get.png)

### 2. GET - ID'ye Bağlı Görevi Listeleme

Sadece endpoint bölümünde belirtilen ID'ye göre görevi getirir.

**Endpoint:**
`GET /api/tasks/:id`

**Postman Testi:**

![GET Tasks](./images/postman-get-id.png)

### 3. GET - Search, Filter ve Sort

Search, Filter ve Sort endpointleri ile veriler üzerinde sıralama, filtreleme ve arama metodları oluşturulur.

**Endpointler:**
`GET /api/tasks/search?title=sayfası`
`GET /api/tasks/filter?status=pending`
`GET /api/tasks/sort?sortBy=priority&order=asc`

**Postman Testleri:**

![GET Tasks](./images/postman-get-search.png)
![GET Tasks](./images/postman-get-filter.png)
![GET Tasks](./images/postman-get-sort.png)

### 4. POST - Görev ekleme

Görev ekleme işlemi için kullanılır.

**Endpoint:**
`POST /api/tasks/`

**Postman Testi:**

![POST Tasks](./images/postman-post.png)

### 5. PUT - Görev güncelleme

Belirli ID'ye göre Görev güncelleme işlemi için kullanılır.

**Endpoint:**
`PUT /api/tasks/:id`

**Postman Testi:**

![POST Tasks](./images/postman-put.png)

### 6. DELETE - Görev güncelleme

Belirli ID'ye göre Görev silme işlemi için kullanılır.

**Endpoint:**
`DELETE /api/tasks/:id`

**Postman Testi:**

![POST Tasks](./images/postman-delete.png)

## Loglama

Projedeki loglama işlemleri sonucunda oluşturulan kayıtlar, proje içerisindeki `log` klasöründe saklanır.

Log kayıtları JSON formatında tutulur. Böylece gerçekleştirilen işlemlere ait kayıtlar yapılandırılmış bir formatta incelenebilir.

## Kullanım Notları

- Komutları çalıştırmadan önce terminalin `src` klasöründe bulunduğundan emin olun.
- Express.js bağımlılığını proje ilk kez kurulurken yükleyin.
- Sunucuyu başlatmak için `node server.js` komutunu kullanın.
