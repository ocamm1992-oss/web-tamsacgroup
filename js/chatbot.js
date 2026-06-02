// ============================================================
// chatbot.js — Chatbot Tamsac Completo v5.0
// ============================================================

// ── BASE DE DATOS DE PRODUCTOS (100+ productos, stock mínimo 100) ──────────
const CHATBOT_PRODUCTS = [
    // ANALGÉSICOS
    { id:1,  name:'Paracetamol 500mg', cat:'Analgésicos', price:18.50, stock:100, unit:'Caja x100', img:'imagen1' },
    { id:2,  name:'Paracetamol 1000mg', cat:'Analgésicos', price:28.00, stock:100, unit:'Caja x50', img:'imagen1' },
    { id:3,  name:'Tramadol 50mg', cat:'Analgésicos', price:45.00, stock:100, unit:'Caja x30', img:'imagen1' },
    { id:4,  name:'Tramadol 100mg Retard', cat:'Analgésicos', price:62.00, stock:100, unit:'Caja x20', img:'imagen1' },
    { id:5,  name:'Ketorolaco 10mg', cat:'Analgésicos', price:32.00, stock:100, unit:'Caja x30', img:'imagen1' },
    { id:6,  name:'Metamizol 500mg', cat:'Analgésicos', price:22.00, stock:100, unit:'Caja x100', img:'imagen1' },
    { id:7,  name:'Naproxeno 500mg', cat:'Analgésicos', price:26.00, stock:100, unit:'Caja x30', img:'imagen1' },

    // ANTIINFLAMATORIOS
    { id:8,  name:'Ibuprofeno 400mg', cat:'Antiinflamatorios', price:24.00, stock:100, unit:'Caja x50', img:'imagen2' },
    { id:9,  name:'Ibuprofeno 600mg', cat:'Antiinflamatorios', price:32.00, stock:100, unit:'Caja x30', img:'imagen2' },
    { id:10, name:'Diclofenaco 50mg', cat:'Antiinflamatorios', price:18.00, stock:100, unit:'Caja x30', img:'imagen2' },
    { id:11, name:'Diclofenaco Gel 1%', cat:'Antiinflamatorios', price:22.00, stock:100, unit:'Tubo 60g', img:'imagen2' },
    { id:12, name:'Meloxicam 15mg', cat:'Antiinflamatorios', price:38.00, stock:100, unit:'Caja x30', img:'imagen2' },
    { id:13, name:'Celecoxib 200mg', cat:'Antiinflamatorios', price:65.00, stock:100, unit:'Caja x30', img:'imagen2' },
    { id:14, name:'Piroxicam 20mg', cat:'Antiinflamatorios', price:25.00, stock:100, unit:'Caja x30', img:'imagen2' },

    // ANTIBIÓTICOS
    { id:15, name:'Amoxicilina 500mg', cat:'Antibióticos', price:35.00, stock:100, unit:'Caja x30', img:'imagen3' },
    { id:16, name:'Amoxicilina + Clavulánico 875/125mg', cat:'Antibióticos', price:78.00, stock:100, unit:'Caja x14', img:'imagen3' },
    { id:17, name:'Azitromicina 500mg', cat:'Antibióticos', price:42.00, stock:100, unit:'Caja x6', img:'imagen3' },
    { id:18, name:'Ciprofloxacino 500mg', cat:'Antibióticos', price:38.00, stock:100, unit:'Caja x14', img:'imagen3' },
    { id:19, name:'Claritromicina 500mg', cat:'Antibióticos', price:55.00, stock:100, unit:'Caja x14', img:'imagen3' },
    { id:20, name:'Eritromicina 500mg', cat:'Antibióticos', price:32.00, stock:100, unit:'Caja x30', img:'imagen3' },
    { id:21, name:'Metronidazol 500mg', cat:'Antibióticos', price:20.00, stock:100, unit:'Caja x30', img:'imagen3' },
    { id:22, name:'Trimetoprim/Sulfametoxazol 800/160mg', cat:'Antibióticos', price:24.00, stock:100, unit:'Caja x20', img:'imagen3' },

    // ANTISÉPTICOS E HIGIENE
    { id:23, name:'Alcohol Medicinal 70°', cat:'Antisépticos', price:12.50, stock:100, unit:'Frasco 1L', img:'imagen5' },
    { id:24, name:'Alcohol Medicinal 96°', cat:'Antisépticos', price:15.00, stock:100, unit:'Frasco 1L', img:'imagen5' },
    { id:25, name:'Agua Oxigenada 10 Vol', cat:'Antisépticos', price:8.50, stock:100, unit:'Frasco 1L', img:'imagen5' },
    { id:26, name:'Yodo Povidona 10%', cat:'Antisépticos', price:18.00, stock:100, unit:'Frasco 500ml', img:'imagen5' },
    { id:27, name:'Clorhexidina 0.12% Enjuague', cat:'Antisépticos', price:22.00, stock:100, unit:'Frasco 500ml', img:'imagen5' },
    { id:28, name:'Guantes Descartables Talla M', cat:'Antisépticos', price:25.00, stock:100, unit:'Caja x100', img:'imagen5' },
    { id:29, name:'Mascarilla Quirúrgica 3 Capas', cat:'Antisépticos', price:18.00, stock:100, unit:'Caja x50', img:'imagen5' },

    // VITAMINAS Y SUPLEMENTOS
    { id:30, name:'Vitamina C 1000mg Efervescente', cat:'Vitaminas', price:45.00, stock:100, unit:'Caja x30', img:'imagen6' },
    { id:31, name:'Vitamina D3 2000 UI', cat:'Vitaminas', price:52.00, stock:100, unit:'Caja x60', img:'imagen6' },
    { id:32, name:'Vitamina E 400 UI', cat:'Vitaminas', price:38.00, stock:100, unit:'Caja x30', img:'imagen6' },
    { id:33, name:'Complejo B Forte', cat:'Vitaminas', price:35.00, stock:100, unit:'Caja x60', img:'imagen6' },
    { id:34, name:'Zinc 50mg', cat:'Vitaminas', price:28.00, stock:100, unit:'Caja x60', img:'imagen6' },
    { id:35, name:'Magnesio 400mg', cat:'Vitaminas', price:42.00, stock:100, unit:'Caja x60', img:'imagen6' },
    { id:36, name:'Omega 3 1000mg', cat:'Vitaminas', price:65.00, stock:100, unit:'Caja x60', img:'imagen6' },
    { id:37, name:'Multivitamínico Adulto', cat:'Vitaminas', price:55.00, stock:100, unit:'Caja x30', img:'imagen6' },
    { id:38, name:'Hierro + Ácido Fólico', cat:'Vitaminas', price:32.00, stock:100, unit:'Caja x60', img:'imagen6' },
    { id:39, name:'Calcio + Vitamina D3', cat:'Vitaminas', price:48.00, stock:100, unit:'Caja x60', img:'imagen6' },

    // GASTROINTESTINAL
    { id:40, name:'Omeprazol 20mg', cat:'Gastrointestinal', price:28.00, stock:100, unit:'Caja x30', img:'imagen7' },
    { id:41, name:'Omeprazol 40mg', cat:'Gastrointestinal', price:42.00, stock:100, unit:'Caja x30', img:'imagen7' },
    { id:42, name:'Esomeprazol 40mg', cat:'Gastrointestinal', price:58.00, stock:100, unit:'Caja x28', img:'imagen7' },
    { id:43, name:'Lansoprazol 30mg', cat:'Gastrointestinal', price:45.00, stock:100, unit:'Caja x30', img:'imagen7' },
    { id:44, name:'Ranitidina 300mg', cat:'Gastrointestinal', price:25.00, stock:100, unit:'Caja x20', img:'imagen7' },
    { id:45, name:'Metoclopramida 10mg', cat:'Gastrointestinal', price:18.00, stock:100, unit:'Caja x30', img:'imagen7' },
    { id:46, name:'Loperamida 2mg', cat:'Gastrointestinal', price:22.00, stock:100, unit:'Caja x12', img:'imagen7' },
    { id:47, name:'Sales de Rehidratación Oral', cat:'Gastrointestinal', price:12.00, stock:100, unit:'Sobre x10', img:'imagen7' },
    { id:48, name:'Simeticona 80mg', cat:'Gastrointestinal', price:20.00, stock:100, unit:'Caja x30', img:'imagen7' },
    { id:49, name:'Bismuto Subsalicilato 262mg', cat:'Gastrointestinal', price:35.00, stock:100, unit:'Frasco 240ml', img:'imagen7' },

    // DIABETES
    { id:50, name:'Metformina 500mg', cat:'Diabetes', price:32.00, stock:100, unit:'Caja x60', img:'imagen8' },
    { id:51, name:'Metformina 850mg', cat:'Diabetes', price:38.00, stock:100, unit:'Caja x60', img:'imagen8' },
    { id:52, name:'Glibenclamida 5mg', cat:'Diabetes', price:22.00, stock:100, unit:'Caja x100', img:'imagen8' },
    { id:53, name:'Glicazida 80mg MR', cat:'Diabetes', price:48.00, stock:100, unit:'Caja x60', img:'imagen8' },
    { id:54, name:'Glipizida 5mg', cat:'Diabetes', price:28.00, stock:100, unit:'Caja x30', img:'imagen8' },
    { id:55, name:'Tiras Reactivas Glucómetro x50', cat:'Diabetes', price:85.00, stock:100, unit:'Caja x50 tiras', img:'imagen8' },
    { id:56, name:'Lancetas Descartables x100', cat:'Diabetes', price:25.00, stock:100, unit:'Caja x100', img:'imagen8' },

    // CARDIOLOGÍA / HIPERTENSIÓN
    { id:57, name:'Losartán 50mg', cat:'Cardiología', price:38.00, stock:100, unit:'Caja x30', img:'imagen9' },
    { id:58, name:'Losartán 100mg', cat:'Cardiología', price:52.00, stock:100, unit:'Caja x30', img:'imagen9' },
    { id:59, name:'Enalapril 10mg', cat:'Cardiología', price:28.00, stock:100, unit:'Caja x30', img:'imagen9' },
    { id:60, name:'Enalapril 20mg', cat:'Cardiología', price:35.00, stock:100, unit:'Caja x30', img:'imagen9' },
    { id:61, name:'Amlodipino 5mg', cat:'Cardiología', price:30.00, stock:100, unit:'Caja x30', img:'imagen9' },
    { id:62, name:'Amlodipino 10mg', cat:'Cardiología', price:42.00, stock:100, unit:'Caja x30', img:'imagen9' },
    { id:63, name:'Atorvastatina 20mg', cat:'Cardiología', price:45.00, stock:100, unit:'Caja x30', img:'imagen9' },
    { id:64, name:'Atorvastatina 40mg', cat:'Cardiología', price:62.00, stock:100, unit:'Caja x30', img:'imagen9' },
    { id:65, name:'Aspirina 100mg', cat:'Cardiología', price:18.00, stock:100, unit:'Caja x30', img:'imagen9' },
    { id:66, name:'Bisoprolol 5mg', cat:'Cardiología', price:38.00, stock:100, unit:'Caja x30', img:'imagen9' },
    { id:67, name:'Carvedilol 25mg', cat:'Cardiología', price:45.00, stock:100, unit:'Caja x30', img:'imagen9' },

    // CUIDADO PERSONAL
    { id:68, name:'Pañales Adulto Talla M', cat:'Cuidado Personal', price:55.00, stock:100, unit:'Paquete x20', img:'imagen10' },
    { id:69, name:'Pañales Adulto Talla G', cat:'Cuidado Personal', price:60.00, stock:100, unit:'Paquete x20', img:'imagen10' },
    { id:70, name:'Pañales Adulto Talla XG', cat:'Cuidado Personal', price:65.00, stock:100, unit:'Paquete x18', img:'imagen10' },
    { id:71, name:'Protector Diario 28cm', cat:'Cuidado Personal', price:22.00, stock:100, unit:'Paquete x30', img:'imagen10' },
    { id:72, name:'Crema Hidratante Corporal', cat:'Cuidado Personal', price:35.00, stock:100, unit:'Tubo 200g', img:'imagen10' },
    { id:73, name:'Crema Cicatrizante', cat:'Cuidado Personal', price:28.00, stock:100, unit:'Tubo 50g', img:'imagen10' },
    { id:74, name:'Termómetro Digital', cat:'Cuidado Personal', price:45.00, stock:100, unit:'Unidad', img:'imagen10' },
    { id:75, name:'Tensiómetro Automático', cat:'Cuidado Personal', price:185.00, stock:100, unit:'Unidad', img:'imagen10' },
    { id:76, name:'Nebulizador Compresor', cat:'Cuidado Personal', price:245.00, stock:100, unit:'Unidad', img:'imagen10' },
    { id:77, name:'Glucómetro Digital', cat:'Cuidado Personal', price:120.00, stock:100, unit:'Unidad', img:'imagen10' },

    // HIGIENE / LIMPIEZA
    { id:78, name:'Cloro Ambientador', cat:'Higiene', price:8.50, stock:100, unit:'Galón 4L', img:'imagen12' },
    { id:79, name:'Desinfectante Multiusos', cat:'Higiene', price:18.00, stock:100, unit:'Galón 4L', img:'imagen12' },
    { id:80, name:'Jabón Antibacterial Líquido', cat:'Higiene', price:22.00, stock:100, unit:'Galón 4L', img:'imagen12' },
    { id:81, name:'Papel Higiénico x12', cat:'Higiene', price:28.00, stock:100, unit:'Paquete x12', img:'imagen12' },
    { id:82, name:'Toallitas Húmedas', cat:'Higiene', price:18.00, stock:100, unit:'Paquete x80', img:'imagen12' },

    // RESPIRATORIO
    { id:83, name:'Salbutamol Aerosol 100mcg', cat:'Respiratorio', price:35.00, stock:100, unit:'Aerosol x200 dosis', img:'imagen13' },
    { id:84, name:'Bromuro de Ipratropio Aerosol', cat:'Respiratorio', price:48.00, stock:100, unit:'Aerosol x200 dosis', img:'imagen13' },
    { id:85, name:'Loratadina 10mg', cat:'Respiratorio', price:22.00, stock:100, unit:'Caja x30', img:'imagen13' },
    { id:86, name:'Cetirizina 10mg', cat:'Respiratorio', price:25.00, stock:100, unit:'Caja x30', img:'imagen13' },
    { id:87, name:'Montelukast 10mg', cat:'Respiratorio', price:58.00, stock:100, unit:'Caja x30', img:'imagen13' },
    { id:88, name:'Descongestivo Nasal Spray', cat:'Respiratorio', price:28.00, stock:100, unit:'Frasco 15ml', img:'imagen13' },
    { id:89, name:'Ambroxol 30mg Jarabe', cat:'Respiratorio', price:25.00, stock:100, unit:'Frasco 120ml', img:'imagen13' },

    // DERMATOLOGÍA
    { id:90, name:'Clotrimazol Crema 1%', cat:'Dermatología', price:18.00, stock:100, unit:'Tubo 30g', img:'imagen14' },
    { id:91, name:'Ketoconazol Crema 2%', cat:'Dermatología', price:22.00, stock:100, unit:'Tubo 30g', img:'imagen14' },
    { id:92, name:'Betametasona Crema 0.1%', cat:'Dermatología', price:20.00, stock:100, unit:'Tubo 30g', img:'imagen14' },
    { id:93, name:'Aciclovir Crema 5%', cat:'Dermatología', price:28.00, stock:100, unit:'Tubo 15g', img:'imagen14' },
    { id:94, name:'Mupirocina Ungüento 2%', cat:'Dermatología', price:32.00, stock:100, unit:'Tubo 15g', img:'imagen14' },

    // NEUROLOGÍA / PSIQUIATRÍA
    { id:95, name:'Fluoxetina 20mg', cat:'Neurología', price:42.00, stock:100, unit:'Caja x30', img:'imagen17' },
    { id:96, name:'Sertralina 50mg', cat:'Neurología', price:48.00, stock:100, unit:'Caja x30', img:'imagen17' },
    { id:97, name:'Alprazolam 0.5mg', cat:'Neurología', price:35.00, stock:100, unit:'Caja x30', img:'imagen17' },
    { id:98, name:'Clonazepam 2mg', cat:'Neurología', price:38.00, stock:100, unit:'Caja x30', img:'imagen17' },
    { id:99, name:'Gabapentina 300mg', cat:'Neurología', price:55.00, stock:100, unit:'Caja x30', img:'imagen17' },
    { id:100, name:'Levodopa/Carbidopa 250/25mg', cat:'Neurología', price:68.00, stock:100, unit:'Caja x30', img:'imagen17' },

    // OFTALMOLOGÍA
    { id:101, name:'Colirio Lubricante', cat:'Oftalmología', price:28.00, stock:100, unit:'Frasco 10ml', img:'imagen19' },
    { id:102, name:'Cloranfenicol Colirio 0.5%', cat:'Oftalmología', price:22.00, stock:100, unit:'Frasco 10ml', img:'imagen19' },
    { id:103, name:'Tobramicina Colirio 0.3%', cat:'Oftalmología', price:35.00, stock:100, unit:'Frasco 5ml', img:'imagen19' },
    { id:104, name:'Timolol Colirio 0.5%', cat:'Oftalmología', price:45.00, stock:100, unit:'Frasco 5ml', img:'imagen19' },

    // UROLOGÍA / GINECOLOGÍA
    { id:105, name:'Nitrofurantoína 100mg', cat:'Urología', price:32.00, stock:100, unit:'Caja x30', img:'imagen25' },
    { id:106, name:'Ofloxacino 400mg', cat:'Urología', price:45.00, stock:100, unit:'Caja x10', img:'imagen25' },
    { id:107, name:'Tamsulosina 0.4mg', cat:'Urología', price:55.00, stock:100, unit:'Caja x30', img:'imagen25' },
    { id:108, name:'Ácido Fólico 5mg', cat:'Ginecología', price:18.00, stock:100, unit:'Caja x60', img:'imagen25' },
    { id:109, name:'Progesterona 200mg', cat:'Ginecología', price:75.00, stock:100, unit:'Caja x30', img:'imagen25' },
    { id:110, name:'Bromocriptina 2.5mg', cat:'Ginecología', price:62.00, stock:100, unit:'Caja x30', img:'imagen25' },
];

// ── TABLA DE ENVÍOS POR REGIÓN DEL PERÚ ─────────────────────────────────────
const SHIPPING_RATES = [
    { region:'Lima Metropolitana', cities:['lima','miraflores','san isidro','surco','la molina','callao','ate','san juan','villa el salvador','comas','independencia','los olivos','san martin de porres','villa maria del triunfo','chorrillos','barranco','jesus maria','lince','pueblo libre','magdalena','san borja','surquillo'], days:'24 horas', cost:15, free_from:300 },
    { region:'Lima Provincias', cities:['cañete','huaura','barranca','huaral','oyón','yauyos','chancay','huacho'], days:'1-2 días hábiles', cost:20, free_from:400 },
    { region:'Arequipa', cities:['arequipa','mollendo','camaná','caravelí'], days:'2-3 días hábiles', cost:25, free_from:500 },
    { region:'Trujillo / La Libertad', cities:['trujillo','la libertad','chimbote','huamachuco','otuzco','virú'], days:'2-3 días hábiles', cost:22, free_from:450 },
    { region:'Piura', cities:['piura','sullana','talara','paita','tumbes','máncora','los órganos'], days:'3-4 días hábiles', cost:28, free_from:500 },
    { region:'Chiclayo / Lambayeque', cities:['chiclayo','lambayeque','ferreñafe','monsefú','cayaltí'], days:'2-3 días hábiles', cost:24, free_from:450 },
    { region:'Cusco', cities:['cusco','sicuani','quillabamba','espinar','machu picchu','urubamba'], days:'3-4 días hábiles', cost:30, free_from:550 },
    { region:'Iquitos / Loreto', cities:['iquitos','loreto','yurimaguas','nauta','requena'], days:'4-5 días hábiles', cost:45, free_from:700 },
    { region:'Tacna', cities:['tacna','tarata','candarave'], days:'3-4 días hábiles', cost:30, free_from:550 },
    { region:'Puno', cities:['puno','juliaca','ilave','desaguadero','huancané','azángaro'], days:'3-4 días hábiles', cost:32, free_from:550 },
    { region:'Huancayo / Junín', cities:['huancayo','junín','tarma','jauja','la oroya','satipo'], days:'2-3 días hábiles', cost:22, free_from:450 },
    { region:'Cajamarca', cities:['cajamarca','jaén','bambamarca','chota','cutervo'], days:'3-4 días hábiles', cost:28, free_from:500 },
    { region:'Ica', cities:['ica','pisco','chincha','nasca','paracas','palpa'], days:'2-3 días hábiles', cost:20, free_from:400 },
    { region:'Ancash', cities:['huaraz','chimbote','casma','huari','carhuaz','yungay'], days:'2-3 días hábiles', cost:24, free_from:450 },
    { region:'Ayacucho', cities:['ayacucho','huanta','cangallo','puquio'], days:'3-4 días hábiles', cost:30, free_from:550 },
    { region:'Amazonas', cities:['chachapoyas','bagua','utcubamba','condorcanqui'], days:'4-5 días hábiles', cost:40, free_from:650 },
    { region:'Apurímac', cities:['abancay','andahuaylalas','apurímac','chalhuanca'], days:'3-4 días hábiles', cost:32, free_from:550 },
    { region:'Huancavelica', cities:['huancavelica','acobamba','lircay'], days:'3-4 días hábiles', cost:28, free_from:500 },
    { region:'Huánuco', cities:['huánuco','tingo maria','leoncio prado','ambo'], days:'3-4 días hábiles', cost:28, free_from:500 },
    { region:'Madre de Dios', cities:['puerto maldonado','tambopata','manu'], days:'4-5 días hábiles', cost:50, free_from:800 },
    { region:'Moquegua', cities:['moquegua','ilo','omate'], days:'3-4 días hábiles', cost:30, free_from:550 },
    { region:'Pasco', cities:['cerro de pasco','oxapampa','pasco'], days:'3-4 días hábiles', cost:28, free_from:500 },
    { region:'San Martín', cities:['tarapoto','moyobamba','bellavista','rioja','juanjui'], days:'3-4 días hábiles', cost:38, free_from:600 },
    { region:'Tumbes', cities:['tumbes','zarumilla','contralmirante villar','aguas verdes'], days:'3-4 días hábiles', cost:32, free_from:550 },
    { region:'Ucayali', cities:['pucallpa','coronel portillo','atalaya','aguaytía'], days:'4-5 días hábiles', cost:45, free_from:700 },
];

// ── COBERTURA BÁSICA ─────────────────────────────────────────────────────────
const COVERAGE = SHIPPING_RATES.map(r => r.region);

// ── FAQS ─────────────────────────────────────────────────────────────────────
const FAQS = {
    'pedido mínimo':'El pedido mínimo es de S/ 150.00 para Lima y S/ 250.00 para provincias. 📦',
    'minimo':'El pedido mínimo es de S/ 150.00 para Lima y S/ 250.00 para provincias. 📦',
    'yape':'✅ Sí aceptamos Yape, Plin, transferencia bancaria y depósito en cuenta.',
    'plin':'✅ Sí aceptamos Yape, Plin, transferencia bancaria y depósito en cuenta.',
    'pago':'✅ Aceptamos Yape, Plin, transferencia bancaria, depósito en cuenta y pago contra entrega en Lima.',
    'factura':'✅ Emitimos factura electrónica y boleta de venta según su requerimiento.',
    'boleta':'✅ Emitimos factura electrónica y boleta de venta según su requerimiento.',
    'courier':'Trabajamos con Shalom, Olva Courier, Cruz del Sur y vehículos propios en Lima. 🚚',
    'garantía':'Todos nuestros productos son originales con registro sanitario DIGEMID. ✅',
    'garantia':'Todos nuestros productos son originales con registro sanitario DIGEMID. ✅',
    'devolución':'Aceptamos cambios dentro de los 7 días hábiles con el producto en buen estado.',
    'devolucion':'Aceptamos cambios dentro de los 7 días hábiles con el producto en buen estado.',
    'horario':'🕒 Atendemos de Lunes a Sábado de 8:00 AM a 6:00 PM.',
    'originales':'✅ Sí, todos nuestros productos provienen directamente de laboratorios certificados con registro DIGEMID.',
    'digemid':'✅ Todos nuestros productos cuentan con Registro Sanitario DIGEMID vigente.',
    'ruc':'Nuestro RUC es 20123456789 — Grupo Tamsac SAC.',
    'direccion':'📍 Estamos en Av. Grau 1250, Lima Centro. Atención presencial Lun-Sáb 8AM-6PM.',
    'dirección':'📍 Estamos en Av. Grau 1250, Lima Centro. Atención presencial Lun-Sáb 8AM-6PM.',
    'whatsapp':'📱 WhatsApp: +51 987 654 321 — Atendemos Lun-Sáb 8AM-6PM.',
    'contacto':'📱 WhatsApp: +51 987 654 321 | 📧 ventas@grupotamsac.com | 🕒 Lun-Sáb 8AM-6PM',
};

// ── PROMOCIONES ACTUALES ─────────────────────────────────────────────────────
const PROMOTIONS = [
    { title:'🔥 Combo Higiene Completo', desc:'Alcohol 1L + Agua Oxigenada + Guantes x100 = S/ 48.00', saving:'Ahorras S/ 7.50' },
    { title:'💊 Pack Vitaminas Inmunidad', desc:'Vitamina C + Vitamina D3 + Zinc + Omega 3 = S/ 175.00', saving:'Ahorras S/ 25.00' },
    { title:'💙 Kit Diabetes Control', desc:'Glucómetro + Tiras x50 + Lancetas x100 = S/ 215.00', saving:'Ahorras S/ 15.00' },
    { title:'❤️ Pack Hipertensión', desc:'Losartán 50mg + Amlodipino 5mg + Aspirina 100mg = S/ 78.00', saving:'Ahorras S/ 10.00' },
    { title:'🎁 10% Descuento', desc:'En pedidos mayores a S/ 500.00 (código: TAMSAC10)', saving:'Aplica automático' },
    { title:'🚚 Envío Gratis Lima', desc:'En pedidos mayores a S/ 300.00 a Lima Metropolitana', saving:'Ahorras S/ 15.00' },
    { title:'📦 Envío Preferencial', desc:'50% descuento en envío a provincias en pedidos >S/ 600.00', saving:'Ahorras hasta S/ 25.00' },
];

// ── BÚSQUEDA FUZZY ───────────────────────────────────────────────────────────
function normalize(str) {
    return str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9\s]/g,'');
}

function searchProducts(query, maxResults=5) {
    const q = normalize(query);
    const words = q.split(/\s+/).filter(w => w.length > 2);
    return CHATBOT_PRODUCTS.filter(p => {
        const name = normalize(p.name);
        const cat  = normalize(p.cat);
        if (name.includes(q) || cat.includes(q)) return true;
        return words.some(w => name.includes(w) || cat.includes(w));
    }).slice(0, maxResults);
}

function findShippingRate(cityQuery) {
    const q = normalize(cityQuery);
    return SHIPPING_RATES.find(r =>
        r.cities.some(c => normalize(c).includes(q) || q.includes(normalize(c))) ||
        normalize(r.region).includes(q)
    );
}

// ── RENDER DE TARJETA DE PRODUCTO ────────────────────────────────────────────
function productCard(p) {
    const imgPath = (window.location.pathname.includes('/html/') ? '../' : '') + `imagen/${p.img}.jpg`;
    return `<div class="chat-product-card">
        <img src="${imgPath}" onerror="this.src='https://via.placeholder.com/80x60/0d6efd/fff?text=💊'" alt="${p.name}">
        <div class="chat-product-info">
            <strong>${p.name}</strong>
            <span class="chat-product-cat">${p.cat}</span>
            <span class="chat-price">S/ ${p.price.toFixed(2)} · ${p.unit}</span>
            <span class="chat-stock in-stock">✅ Stock: ${p.stock} uds</span>
        </div>
        <button class="chat-btn-add" onclick="chatAddToCart(${p.id},'${p.name.replace(/'/g,"\\'")}',${p.price})">🛒 Agregar</button>
    </div>`;
}

// ── RENDER COTIZACIÓN DE ENVÍO ────────────────────────────────────────────────
function shippingCard(rate, orderTotal) {
    const freeShip = orderTotal >= rate.free_from;
    const cost = freeShip ? 0 : rate.cost;
    return `<div class="chat-shipping-card">
        <div class="ship-header">🚚 <strong>${rate.region}</strong></div>
        <div class="ship-detail">⏱️ Tiempo estimado: <strong>${rate.days}</strong></div>
        <div class="ship-detail">📦 Courier: <strong>Shalom / Olva / Cruz del Sur</strong></div>
        <div class="ship-detail">💰 Costo de envío: <strong class="${freeShip?'text-success':'text-primary'}">
            ${freeShip ? '¡GRATIS! 🎉' : `S/ ${cost.toFixed(2)}`}
        </strong></div>
        ${freeShip ? '' : `<div class="ship-free-hint">🎁 Envío gratis desde S/ ${rate.free_from.toFixed(2)}</div>`}
        <div class="ship-couriers">🤝 Aceptamos: Yape · Plin · Transferencia · Depósito</div>
    </div>`;
}

// ── RESPUESTA LOCAL ───────────────────────────────────────────────────────────
function localResponse(msg) {
    const m = normalize(msg);

    // Cotización de envío — detectar ciudad mencionada
    if (m.includes('envio') || m.includes('envío') || m.includes('despacho') || m.includes('delivery') || m.includes('costo envio') || m.includes('cuanto envio') || m.includes('flete') || m.includes('shipping')) {
        const rate = SHIPPING_RATES.find(r => r.cities.some(c => m.includes(normalize(c))) || m.includes(normalize(r.region)));
        if (rate) {
            const total = chatCart.reduce((s,i)=>s+i.price*i.qty, 0);
            return `__SHIPPING__${JSON.stringify({rate, total})}`;
        }
        return '__SHIPPING_SELECTOR__';
    }

    // Cotizar pedido — parsing de cantidades
    if (m.includes('cotizar') || m.includes('cotizacion') || m.includes('precio') && (m.includes('caja') || m.includes('unidad') || /\d+/.test(m))) {
        const products = searchProducts(msg, 5);
        if (products.length) {
            const qty = parseInt(msg.match(/\d+/)?.[0] || '1');
            const result = products.map(p => `
                <div class="chat-quote-row">
                    <span><strong>${p.name}</strong> (${p.unit})</span>
                    <span>S/ ${p.price.toFixed(2)} c/u</span>
                    ${qty > 1 ? `<span class="text-primary">x${qty} = <strong>S/ ${(p.price*qty).toFixed(2)}</strong></span>` : ''}
                </div>`).join('');
            return `<strong>💰 Cotización:</strong><div class="chat-quote-list">${result}</div><small>*Precios sin IGV incluido. Mín. pedido Lima S/150, provincias S/250.</small>`;
        }
    }

    // Rastrear pedido
    if (m.includes('rastrear') || m.includes('seguimiento') || m.includes('pedido') && /[a-z]{3,}-?\d{4,}/i.test(msg)) {
        const trackCode = msg.match(/[A-Z]{2,}-?\d{4,}/i)?.[0];
        if (trackCode) {
            return `__TRACKING__${trackCode}`;
        }
        return null;
    }

    // Buscar ciudad directamente para envíos
    for (const rate of SHIPPING_RATES) {
        for (const city of rate.cities) {
            if (m.includes(normalize(city)) && m.length < 50) {
                const total = chatCart.reduce((s,i)=>s+i.price*i.qty, 0);
                return `__SHIPPING__${JSON.stringify({rate, total})}`;
            }
        }
    }

    // FAQs
    for (const [key, val] of Object.entries(FAQS)) {
        if (m.includes(normalize(key))) return val;
    }

    // Stock / precio / producto
    const productKeywords = ['stock','precio','disponib','busco','tiene','quiero','necesito','comprar','cuanto','costo','paracetamol','ibuprofeno','amoxicilina','alcohol','vitamina','omeprazol','metformina','losartan','insulina','ciprofloxacino','azitromicina','diclofenaco','atorvastatina','aspirina','loratadina','salbutamol','glucometro','termometro','pañal','jeringa','suero','ampicilina'];
    if (productKeywords.some(k => m.includes(k))) {
        const products = searchProducts(msg, 4);
        if (products.length) return `__PRODUCTS__${JSON.stringify(products)}`;
    }

    return null;
}

// ── CARRITO ───────────────────────────────────────────────────────────────────
let chatCart = [];
function chatAddToCart(id, name, price) {
    const ex = chatCart.find(i=>i.id===id);
    if(ex) ex.qty++;
    else chatCart.push({id, name, price, qty:1});
    const total = chatCart.reduce((s,i)=>s+i.price*i.qty,0);
    const count = chatCart.reduce((s,i)=>s+i.qty,0);
    appendBotMsg(`🛒 <strong>${name}</strong> agregado al carrito.<br>
        <div class="chat-cart-summary">
            <span>🧺 ${count} producto(s)</span>
            <span class="chat-price">Total: S/ ${total.toFixed(2)}</span>
            <button class="chat-btn-mini" onclick="showCart()">Ver carrito</button>
        </div>`);
}

function showCart() {
    if (chatCart.length === 0) { appendBotMsg('🛒 Tu carrito está vacío.'); return; }
    const rows = chatCart.map(i=>`
        <div class="chat-cart-row">
            <span>${i.name} x${i.qty}</span>
            <span class="chat-price">S/ ${(i.price*i.qty).toFixed(2)}</span>
            <button class="chat-btn-remove" onclick="removeFromCart(${i.id})">✕</button>
        </div>`).join('');
    const total = chatCart.reduce((s,i)=>s+i.price*i.qty,0);
    appendBotMsg(`<strong>🛒 Tu Carrito:</strong>
        <div class="chat-cart-list">${rows}</div>
        <div class="chat-cart-total">Total: <strong class="chat-price">S/ ${total.toFixed(2)}</strong></div>
        <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">
            <button class="chat-btn-add" onclick="handleQuick('envio')">🚚 Calcular envío</button>
            <button class="chat-btn-add" onclick="handleQuick('asesor')">📞 Confirmar pedido</button>
        </div>`);
}

function removeFromCart(id) {
    chatCart = chatCart.filter(i=>i.id!==id);
    appendBotMsg('✅ Producto eliminado del carrito.');
    showCart();
}

// ── SIMULACIÓN DE RASTREO ─────────────────────────────────────────────────────
function simulateTracking(code) {
    const statuses = [
        { icon:'✅', label:'Pedido confirmado', detail:'Tu pedido fue procesado y confirmado.' },
        { icon:'📦', label:'En preparación', detail:'Estamos preparando y empacando tus productos.' },
        { icon:'🚚', label:'Enviado', detail:'Tu pedido está en camino con Olva Courier.' },
        { icon:'📍', label:'En tránsito', detail:'El paquete está en el hub de distribución regional.' },
    ];
    const idx = Math.abs(code.split('').reduce((a,c)=>a+c.charCodeAt(0),0)) % statuses.length;
    const current = statuses[idx];
    const bars = statuses.map((s,i)=>
        `<div class="track-step ${i<=idx?'done':''}">${s.icon} <span>${s.label}</span></div>`
    ).join('');
    return `<strong>📦 Rastreo: ${code.toUpperCase()}</strong>
        <div class="chat-tracking">${bars}</div>
        <div class="track-current">Estado actual: <strong>${current.label}</strong><br><small>${current.detail}</small></div>
        <small>Para rastreo exacto, contacta a tu courier asignado.</small>`;
}

// ── BOTONES RÁPIDOS ───────────────────────────────────────────────────────────
function quickButtons() {
    return `<div class="chat-quick-btns">
        <button onclick="handleQuick('buscar')">🔎 Buscar productos</button>
        <button onclick="handleQuick('stock')">📦 Consultar stock</button>
        <button onclick="handleQuick('cotizar')">💰 Cotizar pedido</button>
        <button onclick="handleQuick('rastrear')">🚚 Rastrear pedido</button>
        <button onclick="handleQuick('promos')">🎁 Promociones</button>
        <button onclick="handleQuick('envio')">🌎 Cotizar envío</button>
        <button onclick="handleQuick('asesor')">👩‍💼 Hablar con asesor</button>
    </div>`;
}

// ── SELECTOR DE REGIÓN PARA ENVÍOS ───────────────────────────────────────────
function regionSelector() {
    const regions = SHIPPING_RATES.map(r =>
        `<button class="chat-region-btn" onclick="showShippingForRegion('${r.region}')">${r.region}</button>`
    ).join('');
    return `<strong>🌎 ¿A dónde enviamos?</strong><br>
        <small>Selecciona tu región para ver el costo y tiempo estimado:</small>
        <div class="chat-region-grid">${regions}</div>`;
}

function showShippingForRegion(regionName) {
    const rate = SHIPPING_RATES.find(r => r.region === regionName);
    if (!rate) return;
    const total = chatCart.reduce((s,i)=>s+i.price*i.qty, 0);
    appendBotMsg(`${shippingCard(rate, total)}<br><small>💡 ¿Tienes otro destino? Escríbelo y lo cotizo.</small>`);
}

// ── HANDLEQUICK ───────────────────────────────────────────────────────────────
function handleQuick(action) {
    if (action === 'buscar') {
        appendBotMsg('🔎 <strong>Búsqueda de Productos</strong><br>Escribe el nombre del medicamento, categoría o principio activo que necesitas. Tenemos más de 110 productos disponibles.<br><br>Ejemplo: <em>"paracetamol", "antibióticos", "vitaminas", "pañales"</em>');
    } else if (action === 'stock') {
        appendBotMsg('📦 <strong>Consulta de Stock</strong><br>Dime el nombre del producto y te confirmo el stock disponible en tiempo real.<br><br>Todos nuestros productos tienen stock mínimo garantizado de 100 unidades.');
    } else if (action === 'cotizar') {
        appendBotMsg('💰 <strong>Cotizar Pedido</strong><br>Escribe los productos con la cantidad que necesitas.<br><br>Ejemplo:<br>• <em>"50 cajas Paracetamol 500mg"</em><br>• <em>"100 Ibuprofeno 400mg y 30 Omeprazol"</em><br>• <em>"precio losartan 50mg"</em><br><br>📌 Pedido mínimo: S/ 150 Lima · S/ 250 Provincias');
    } else if (action === 'rastrear') {
        appendBotMsg('🚚 <strong>Rastrear Pedido</strong><br>Ingresa tu <strong>número de pedido</strong> o <strong>código de guía</strong> del courier.<br><br>Formato: <em>TMS-2025001</em> o el código que te enviamos por WhatsApp/email.<br><br>También puedes rastrear directamente en:<br>• <a href="https://www.sholam.pe" target="_blank">Shalom</a> · <a href="https://www.olvacourier.com" target="_blank">Olva</a> · <a href="https://www.cruzdelsur.com.pe" target="_blank">Cruz del Sur</a>');
    } else if (action === 'promos') {
        const promoHtml = PROMOTIONS.map(p =>
            `<div class="chat-promo-card"><strong>${p.title}</strong><br><span>${p.desc}</span><br><small class="text-success">${p.saving}</small></div>`
        ).join('');
        appendBotMsg(`🎁 <strong>Promociones del Mes</strong><br><div class="chat-promos">${promoHtml}</div>`);
    } else if (action === 'envio') {
        appendBotMsg(regionSelector());
    } else if (action === 'asesor') {
        appendBotMsg(`👩‍💼 <strong>Hablar con un Asesor</strong><br><br>
            Nuestros asesores te atienden <strong>Lun-Sáb 8AM-6PM</strong>.<br><br>
            <a href="https://wa.me/51987654321?text=Hola! Me comunico desde el chatbot Tamsac." target="_blank" style="display:inline-block;background:#25D366;color:#fff;padding:8px 16px;border-radius:50px;text-decoration:none;font-weight:700;margin:4px 0;">
                📱 WhatsApp: +51 987 654 321
            </a><br>
            📧 ventas@grupotamsac.com<br>
            📍 Av. Grau 1250, Lima`);
    }
}

// ── MENSAJES ──────────────────────────────────────────────────────────────────
let chatMessages = [];

function appendUserMsg(text) {
    const body = document.getElementById('chatBody');
    if(!body) return;
    const div = document.createElement('div');
    div.className = 'chat-msg user';
    div.innerHTML = `<span>${text}</span>`;
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
}

function appendBotMsg(html, typing=false) {
    const body = document.getElementById('chatBody');
    if(!body) return;
    if(typing) {
        const t = document.createElement('div');
        t.id = 'chatTyping'; t.className = 'chat-msg bot typing-indicator';
        t.innerHTML = '<span><span></span><span></span><span></span></span>';
        body.appendChild(t);
        body.scrollTop = body.scrollHeight;
        return;
    }
    const old = document.getElementById('chatTyping');
    if(old) old.remove();
    const div = document.createElement('div');
    div.className = 'chat-msg bot';

    if(html.startsWith('__PRODUCTS__')) {
        const products = JSON.parse(html.replace('__PRODUCTS__',''));
        div.innerHTML = `<span>Encontré <strong>${products.length}</strong> producto(s):<br><div class="chat-products-list">${products.map(productCard).join('')}</div></span>`;
    } else if(html.startsWith('__SHIPPING__')) {
        const {rate, total} = JSON.parse(html.replace('__SHIPPING__',''));
        div.innerHTML = `<span>${shippingCard(rate, total)}</span>`;
    } else if(html === '__SHIPPING_SELECTOR__') {
        div.innerHTML = `<span>${regionSelector()}</span>`;
    } else if(html.startsWith('__TRACKING__')) {
        const code = html.replace('__TRACKING__','');
        div.innerHTML = `<span>${simulateTracking(code)}</span>`;
    } else {
        div.innerHTML = `<span>${html}</span>`;
    }
    body.appendChild(div);
    body.scrollTop = body.scrollHeight;
}

// ── ENVIAR MENSAJE ────────────────────────────────────────────────────────────
async function sendChatMessage(text) {
    if(!text.trim()) return;
    appendUserMsg(text);
    chatMessages.push({ role:'user', content: text });
    appendBotMsg('', true);

    // Rastreo por código
    const trackMatch = text.match(/[A-Z]{2,4}-?\d{4,}/i);
    if(trackMatch) {
        await new Promise(r=>setTimeout(r,700));
        appendBotMsg(`__TRACKING__${trackMatch[0]}`);
        return;
    }

    // Respuesta local primero
    const local = localResponse(text);
    if(local) {
        await new Promise(r=>setTimeout(r,600));
        appendBotMsg(local);
        chatMessages.push({ role:'assistant', content: '[Respuesta local]' });
        return;
    }

    // IA como fallback
    try {
        const systemPrompt = `Eres el asistente virtual de Grupo Tamsac, distribuidora farmacéutica líder en Perú con más de 110 productos en stock.
Responde siempre en español, de forma concisa, amigable y profesional.
Información clave:
- Más de 110 productos: analgésicos, antibióticos, vitaminas, antisépticos, diabetes, cardiología, cuidado personal, higiene y más
- Stock mínimo garantizado: 100 unidades por producto
- Envíos a todo el Perú: Lima 24h, provincias 2-5 días hábiles según zona
- Acepta: Yape, Plin, transferencia bancaria, depósito en cuenta
- Pedido mínimo: S/ 150 Lima, S/ 250 provincias
- WhatsApp: +51 987 654 321 | Email: ventas@grupotamsac.com
- Horario: Lunes-Sábado 8AM-6PM
- Factura y boleta electrónica disponible
- Productos con Registro Sanitario DIGEMID
Si preguntan por envíos a una ciudad, menciona que pueden usar el botón "🌎 Cotizar envío" o escribir el nombre de su ciudad.
Responde en máximo 3-4 oraciones. Usa emojis apropiados.`;

        const res = await fetch('https://api.anthropic.com/v1/messages', {
            method:'POST',
            headers:{'Content-Type':'application/json'},
            body: JSON.stringify({
                model:'claude-sonnet-4-20250514',
                max_tokens:400,
                system: systemPrompt,
                messages: chatMessages.slice(-8)
            })
        });
        const data = await res.json();
        const reply = data.content?.[0]?.text || '😔 No pude procesar tu consulta. ¿Deseas hablar con un asesor? <br><a href="https://wa.me/51987654321" target="_blank" style="color:#25D366">📱 WhatsApp</a>';
        appendBotMsg(reply);
        chatMessages.push({ role:'assistant', content: reply });
    } catch(err) {
        appendBotMsg('😔 No pude conectarme. Contáctanos por <a href="https://wa.me/51987654321" target="_blank" style="color:#25D366">WhatsApp</a> 📱');
    }
}

// ── INIT UI ───────────────────────────────────────────────────────────────────
function initChatbot() {
    if(document.getElementById('chatbotWidget')) return;

    const widget = document.createElement('div');
    widget.id = 'chatbotWidget';
    widget.innerHTML = `
    <button id="chatToggleBtn" onclick="toggleChat()" title="Chat con Tamsac">
        <div class="chat-bot-avatar">
            <div class="bot-face">
                <div class="bot-eye left"></div>
                <div class="bot-eye right"></div>
                <div class="bot-antenna"></div>
                <div class="bot-dot"></div>
                <div class="bot-smile"></div>
                <div class="bot-chin-dot"></div>
            </div>
        </div>
        <div class="chat-notif-badge" id="chatBadge">1</div>
    </button>

    <div id="chatWindow" class="chat-window d-none">
        <div class="chat-header">
            <div class="chat-header-avatar">
                <div class="bot-face-sm">
                    <div class="bot-eye-sm left"></div>
                    <div class="bot-eye-sm right"></div>
                    <div class="bot-dot-sm"></div>
                    <div class="bot-smile-sm"></div>
                </div>
            </div>
            <div class="chat-header-info">
                <strong>Asistente Tamsac</strong>
                <span class="chat-status"><span class="status-dot"></span>En línea · 110+ productos</span>
            </div>
            <div class="chat-header-actions">
                <button onclick="showCart()" title="Ver carrito">🛒</button>
                <button onclick="clearChat()" title="Limpiar chat"><i class="bi bi-trash3"></i></button>
                <button onclick="toggleChat()" title="Cerrar"><i class="bi bi-x-lg"></i></button>
            </div>
        </div>
        <div class="chat-body" id="chatBody"></div>
        <div class="chat-input-area">
            <input type="text" id="chatInput" placeholder="Escribe tu mensaje..." autocomplete="off"
                onkeydown="if(event.key==='Enter'){const v=this.value;this.value='';sendChatMessage(v);}">
            <button onclick="const v=document.getElementById('chatInput').value;document.getElementById('chatInput').value='';sendChatMessage(v);">
                <i class="bi bi-send-fill"></i>
            </button>
        </div>
        <div class="chat-footer-note">🔒 Conversación segura · Grupo Tamsac · Reg. DIGEMID</div>
    </div>`;
    document.body.appendChild(widget);
    addChatStyles();
    showWelcome();
}

function showWelcome() {
    setTimeout(() => {
        appendBotMsg(`👋 <strong>¡Bienvenido a Farmaco Tamsac!</strong><br>
            Tu distribuidora farmacéutica de confianza 💊<br>
            110+ productos · Envíos a todo Perú 🇵🇪<br><br>
            ¿En qué podemos ayudarte hoy?<br>${quickButtons()}`);
    }, 500);
}

function clearChat() {
    const b = document.getElementById('chatBody');
    if(b) { b.innerHTML=''; chatMessages=[]; chatCart=[]; }
    showWelcome();
}

let chatOpen = false;
function toggleChat() {
    chatOpen = !chatOpen;
    const win = document.getElementById('chatWindow');
    const badge = document.getElementById('chatBadge');
    win.classList.toggle('d-none', !chatOpen);
    if(chatOpen && badge) badge.style.display='none';
    if(chatOpen) document.getElementById('chatBody').scrollTop = 9999;
}

// ── ESTILOS ───────────────────────────────────────────────────────────────────
function addChatStyles() {
    const s = document.createElement('style');
    s.textContent = `
    #chatbotWidget{position:fixed;bottom:24px;right:24px;z-index:9999;font-family:'Lato',sans-serif;}
    #chatToggleBtn{width:64px;height:64px;border-radius:50%;border:none;background:linear-gradient(135deg,#0d6efd,#0dcaf0);cursor:pointer;position:relative;box-shadow:0 6px 24px rgba(13,110,253,.5);transition:transform .2s;}
    #chatToggleBtn:hover{transform:scale(1.08);}
    .chat-bot-avatar{width:100%;height:100%;display:flex;align-items:center;justify-content:center;}
    .bot-face{width:42px;height:42px;background:linear-gradient(145deg,#e8eef5,#c8d8e8);border-radius:50%;position:relative;border:2px solid rgba(255,255,255,.7);box-shadow:inset 0 2px 4px rgba(255,255,255,.6),inset 0 -2px 4px rgba(0,0,0,.1);}
    .bot-eye{width:8px;height:8px;background:#1a1d23;border-radius:50%;position:absolute;top:12px;}
    .bot-eye.left{left:9px;}.bot-eye.right{right:9px;}
    .bot-antenna{width:4px;height:8px;background:#94a3b8;position:absolute;top:-9px;left:50%;transform:translateX(-50%);border-radius:2px;}
    .bot-antenna::after{content:'';width:6px;height:6px;background:#0dcaf0;border-radius:50%;position:absolute;top:-4px;left:-1px;box-shadow:0 0 6px #0dcaf0;}
    .bot-dot{width:6px;height:6px;background:#0d6efd;border-radius:50%;position:absolute;top:-2px;left:-2px;}
    .bot-smile{width:16px;height:8px;border:2px solid #475569;border-top:none;border-radius:0 0 8px 8px;position:absolute;bottom:8px;left:13px;}
    .bot-chin-dot{width:5px;height:5px;background:#0dcaf0;border-radius:50%;position:absolute;bottom:2px;left:50%;transform:translateX(-50%);}
    .chat-notif-badge{position:absolute;top:-4px;right:-4px;background:#dc3545;color:#fff;font-size:.65rem;font-weight:800;border-radius:50%;width:20px;height:20px;display:flex;align-items:center;justify-content:center;border:2px solid #fff;}
    .chat-window{position:absolute;bottom:76px;right:0;width:370px;max-height:580px;background:#fff;border-radius:18px;box-shadow:0 16px 60px rgba(0,0,0,.22);display:flex;flex-direction:column;overflow:hidden;border:1px solid #e2e8f0;animation:chatSlideIn .25s ease;}
    @keyframes chatSlideIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
    .chat-header{background:linear-gradient(135deg,#0a4dbf,#0d6efd 60%,#0dcaf0);padding:14px 16px;display:flex;align-items:center;gap:10px;color:#fff;}
    .chat-header-avatar{width:38px;height:38px;background:rgba(255,255,255,0.2);border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;}
    .bot-face-sm{width:28px;height:28px;background:linear-gradient(145deg,#e8eef5,#c8d8e8);border-radius:50%;position:relative;}
    .bot-eye-sm{width:5px;height:5px;background:#1a1d23;border-radius:50%;position:absolute;top:7px;}
    .bot-eye-sm.left{left:5px;}.bot-eye-sm.right{right:5px;}
    .bot-dot-sm{width:4px;height:4px;background:#0d6efd;border-radius:50%;position:absolute;top:0px;left:-2px;}
    .bot-smile-sm{width:10px;height:5px;border:2px solid #475569;border-top:none;border-radius:0 0 5px 5px;position:absolute;bottom:5px;left:9px;}
    .chat-header-info{flex:1;}
    .chat-header-info strong{display:block;font-size:.9rem;}
    .chat-status{font-size:.72rem;opacity:.85;display:flex;align-items:center;gap:4px;}
    .status-dot{width:7px;height:7px;background:#4ade80;border-radius:50%;animation:pulse 2s infinite;}
    @keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
    .chat-header-actions{display:flex;gap:4px;}
    .chat-header-actions button{background:rgba(255,255,255,.15);border:none;color:#fff;width:28px;height:28px;border-radius:50%;cursor:pointer;font-size:.8rem;display:flex;align-items:center;justify-content:center;}
    .chat-header-actions button:hover{background:rgba(255,255,255,.28);}
    .chat-body{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:#f8fafc;max-height:400px;}
    .chat-msg{display:flex;max-width:96%;}
    .chat-msg.user{justify-content:flex-end;align-self:flex-end;}
    .chat-msg.bot{align-self:flex-start;}
    .chat-msg.user span{background:linear-gradient(135deg,#0d6efd,#0a58ca);color:#fff;padding:10px 14px;border-radius:18px 18px 4px 18px;font-size:.88rem;line-height:1.5;}
    .chat-msg.bot span{background:#fff;color:#334155;padding:10px 14px;border-radius:4px 18px 18px 18px;font-size:.88rem;line-height:1.6;box-shadow:0 1px 4px rgba(0,0,0,.08);border:1px solid #e2e8f0;display:block;}
    .chat-msg.bot span a{color:#0d6efd;}
    .typing-indicator span{display:flex;gap:5px;padding:8px 14px;background:#fff;border-radius:4px 18px 18px 18px;box-shadow:0 1px 4px rgba(0,0,0,.08);border:1px solid #e2e8f0;}
    .typing-indicator span span{width:8px;height:8px;background:#94a3b8;border-radius:50%;animation:bounce .8s infinite;}
    .typing-indicator span span:nth-child(2){animation-delay:.15s;}
    .typing-indicator span span:nth-child(3){animation-delay:.3s;}
    @keyframes bounce{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-6px)}}
    .chat-quick-btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;}
    .chat-quick-btns button{background:#fff;border:1.5px solid #cbd5e1;border-radius:50px;padding:5px 11px;font-size:.78rem;font-weight:600;color:#0d6efd;cursor:pointer;transition:all .2s;}
    .chat-quick-btns button:hover{background:#0d6efd;color:#fff;border-color:#0d6efd;}
    .chat-products-list{display:flex;flex-direction:column;gap:8px;margin-top:8px;}
    .chat-product-card{display:flex;align-items:flex-start;gap:8px;background:#f1f5f9;border-radius:10px;padding:8px;border:1px solid #e2e8f0;}
    .chat-product-card img{width:56px;height:48px;object-fit:cover;border-radius:6px;flex-shrink:0;}
    .chat-product-info{flex:1;display:flex;flex-direction:column;gap:2px;}
    .chat-product-info strong{font-size:.82rem;color:#1e293b;}
    .chat-product-cat{font-size:.72rem;color:#64748b;}
    .chat-price{font-size:.8rem;font-weight:700;color:#0d6efd;}
    .chat-stock{font-size:.72rem;}
    .in-stock{color:#198754;}.out-stock{color:#dc3545;}
    .chat-btn-add{background:#0d6efd;color:#fff;border:none;border-radius:6px;padding:5px 9px;font-size:.72rem;font-weight:700;cursor:pointer;white-space:nowrap;align-self:flex-end;}
    .chat-btn-add:hover{background:#0a58ca;}
    .chat-btn-mini{background:#e2e8f0;color:#334155;border:none;border-radius:6px;padding:3px 8px;font-size:.72rem;cursor:pointer;}
    .chat-btn-remove{background:#fee2e2;color:#dc3545;border:none;border-radius:4px;padding:2px 6px;font-size:.7rem;cursor:pointer;}
    .chat-cart-summary{display:flex;align-items:center;gap:8px;margin-top:6px;padding:6px;background:#f1f5f9;border-radius:8px;font-size:.82rem;}
    .chat-cart-list{display:flex;flex-direction:column;gap:4px;margin:8px 0;}
    .chat-cart-row{display:flex;align-items:center;gap:8px;padding:4px 0;border-bottom:1px solid #f1f5f9;font-size:.82rem;}
    .chat-cart-row span{flex:1;}
    .chat-cart-total{text-align:right;font-size:.9rem;padding-top:4px;}
    /* SHIPPING */
    .chat-shipping-card{background:#f0f9ff;border:1.5px solid #bae6fd;border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:5px;}
    .ship-header{font-size:.9rem;color:#0369a1;}
    .ship-detail{font-size:.82rem;color:#334155;}
    .ship-free-hint{font-size:.75rem;color:#7c3aed;background:#ede9fe;border-radius:6px;padding:3px 8px;}
    .ship-couriers{font-size:.75rem;color:#64748b;margin-top:2px;}
    .text-success{color:#16a34a!important;}.text-primary{color:#0d6efd!important;}
    /* REGIONES */
    .chat-region-grid{display:flex;flex-wrap:wrap;gap:5px;margin-top:8px;}
    .chat-region-btn{background:#fff;border:1.5px solid #cbd5e1;border-radius:50px;padding:4px 10px;font-size:.75rem;font-weight:600;color:#0d6efd;cursor:pointer;transition:all .2s;}
    .chat-region-btn:hover{background:#0d6efd;color:#fff;border-color:#0d6efd;}
    /* COTIZACIÓN */
    .chat-quote-list{display:flex;flex-direction:column;gap:5px;margin:8px 0;}
    .chat-quote-row{background:#f8fafc;border-radius:8px;padding:6px 10px;font-size:.82rem;display:flex;flex-direction:column;gap:2px;border-left:3px solid #0d6efd;}
    /* TRACKING */
    .chat-tracking{display:flex;flex-direction:column;gap:6px;margin:10px 0;}
    .track-step{display:flex;align-items:center;gap:8px;font-size:.82rem;color:#94a3b8;padding:4px 0;}
    .track-step.done{color:#334155;font-weight:600;}
    .track-step.done::after{content:'';flex:1;height:2px;background:#0d6efd;border-radius:1px;}
    .track-current{background:#f0fdf4;border:1.5px solid #86efac;border-radius:8px;padding:8px;font-size:.82rem;}
    /* PROMOS */
    .chat-promos{display:flex;flex-direction:column;gap:7px;margin-top:8px;}
    .chat-promo-card{background:#fff7ed;border:1.5px solid #fed7aa;border-radius:10px;padding:8px 12px;font-size:.82rem;color:#1e293b;}
    .chat-promo-card strong{display:block;margin-bottom:2px;}
    /* INPUT */
    .chat-input-area{display:flex;gap:8px;padding:12px 14px;border-top:1px solid #e2e8f0;background:#fff;}
    .chat-input-area input{flex:1;border:1.5px solid #e2e8f0;border-radius:50px;padding:.45rem .9rem;font-size:.88rem;outline:none;transition:border-color .2s;}
    .chat-input-area input:focus{border-color:#0d6efd;}
    .chat-input-area button{background:#0d6efd;color:#fff;border:none;border-radius:50%;width:38px;height:38px;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;}
    .chat-input-area button:hover{background:#0a58ca;}
    .chat-footer-note{text-align:center;font-size:.68rem;color:#94a3b8;padding:4px 0 8px;background:#fff;}
    @media(max-width:400px){.chat-window{width:calc(100vw - 32px);right:-8px;}}
    `;
    document.head.appendChild(s);
}

document.addEventListener('DOMContentLoaded', initChatbot);
