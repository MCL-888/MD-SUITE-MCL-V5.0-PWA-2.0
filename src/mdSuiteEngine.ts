/* ============================================================================
   MD SUITE MCL V5.0 - MOTOR LOCAL / OFFLINE PARA NAVEGADOR Y PWA iOS SAFARI
============================================================================ */

declare const XLSX: any;

let initialized = false;

export function initMdSuite() {
  if (initialized) {
    applyTheme();
    renderAuthOrApp();
    return;
  }
  initialized = true;

  // ---------- Constantes y Claves de Almacenamiento Local ----------
  const ADMIN_MASTER_USER = 'AMACAL';
  const ADMIN_MASTER_PIN = '9937';
  const ADMIN_MASTER_KEY = 'MD-ADMIN-9937';
  const ADMIN_CONTACT_EMAIL = 'alberto.macalb@gmail.com';
  const DEMO_DURATION_MS = 2 * 60 * 60 * 1000;

  const LS_KEYS = {
    AUTH: 'md5_auth_profile',
    MDUS_SEQ: 'md5_mdus_seq',
    THEME: 'md5_theme_mode',
    CLIENTS: 'md5_clients',
    INVENTORY: 'md5_inventory',
    RECEIVABLES: 'md5_receivables',
    SHIPMENTS: 'md5_shipments',
    SALES: 'md5_sales',
    DESGLOSE: 'md5_sales_desglose',
    META: 'md5_metadata',
  };

  // ---------- Datos Iniciales Precargados (63 Clientes + Muestras) ----------
  const DEFAULT_CLIENTS = (
    [
      ['C000017', 'JOSE JUSTO SEVILLA SUAREZ', 'DEALER', 'OAXACA', 'JUAREZ SUR', 0],
      ['C000056', 'LIZBETH CORREA GARCIA', 'DEALER', 'VERACRUZ', 'LOMAS VERDES', 45249.14],
      ['C000064', 'ATRUM MOTORS DE MEXICO', 'DEALER', 'NUEVO LEON', 'CANDIANI', 0],
      ['C000167', 'RODOLFO GOMEZ ALARCON', 'DEALER', 'OAXACA', 'ISLA CENTRO', 85719.21],
      ['C000318', 'MOTOS EL ARGENTINO', 'REFACCIONARIA', 'JALISCO', 'HACIENDA SANTA FE', 0],
      ['C000339', 'MOTOSHOP TABASCO', 'DEALER', 'TABASCO', 'VILLAHERMOSA CENTRO', 310894.98],
      ['C000345', 'REFACCIONES Y SERVICIO APACHE', 'REFACCIONARIA', 'CHIAPAS', 'TUXTLA GUTIERREZ CENTRO', 0],
      ['C000350', 'HUGO CONCEPCION HERNANDEZ HERNANDEZ', 'REFACCIONARIA', 'TABASCO', 'DOMICILIO DE ENTREGA', 0],
      ['C000367', 'MANUEL ALEJANDRO LOPEZ ROJAS', 'MAYORISTA', 'OAXACA', 'OAXACA', 0],
      ['C000375', 'JUAN GOMEZ RUIZ', 'REFACCIONARIA', 'CHIAPAS', 'TEOPISCA', 0],
      ['C000378', 'MARIBEL LUIS MARTINEZ', 'DEALER', 'OAXACA', 'ZAACHILA', 0],
      ['C000386', 'JUAN GABRIEL VAZQUEZ VELAZQUEZ', 'REFACCIONARIA', 'CHIAPAS', 'CINTALAPA DE FIGUEROA CENTRO', 0],
      ['C000389', 'MILDRED YANIRA ROJAS MONTEJO', 'REFACCIONARIA', 'CHIAPAS', 'EL CEDRO', 69603.21],
      ['C000419', 'ALFONSO DE JESUS CHAGOYA LOPEZ', 'REFACCIONARIA', 'OAXACA', 'EL ROSARIO PARTE ALTA', 0],
      ['C000433', 'ALEJANDRO GARCIA VIDAL', 'REFACCIONARIA', 'OAXACA', 'OAXACA', 0],
      ['C000447', 'ALEJANDRA DE LOS SANTOS SOLIS', 'DEALER', 'CHIAPAS', 'LAS ANIMAS', 2806.76],
      ['C000477', 'JOSE HECTOR ROJAS BARRERA', 'REFACCIONARIA', 'TABASCO', 'TABASCO', 0],
      ['C000479', 'MIQUEAS MARTINEZ LLANDEZ', 'REFACCIONARIA', 'OAXACA', 'HEROICA CIUDAD DE EJUTLA DE CRESPO CENTRO', 14400],
      ['C000483', 'MARIEL MORALES GERONIMO', 'REFACCIONARIA', 'TABASCO', 'TABASCO', 0],
      ['C000485', 'JORGE ANTONIO PADILLA ARIAS', 'REFACCIONARIA', 'COLIMA', 'MARINA NACIONAL', 0],
      ['C000488', 'LUCIA JUAREZ HERNANDEZ', 'REFACCIONARIA', 'TABASCO', 'TABASCO', 0],
      ['C000518', 'JOSE ANTONIO UC MAY', 'REFACCIONARIA', 'YUCATAN', 'YUCATAN', 0],
      ['C000526', 'URIEL HORACIO FLORES ORTEGA', 'REFACCIONARIA', 'OAXACA', 'OAXACA', 0],
      ['C000533', 'GERARDO CRUZ OCAÑA', 'REFACCIONARIA', 'CHIAPAS', 'CHIAPAS', 0],
      ['C000535', 'NORMA GUADALUPE SANSORES CHABLE', 'REFACCIONARIA', 'OAXACA', 'OAXACA', 0],
      ['C000618', 'AGUSTIN REYES VALENCIA', 'REFACCIONARIA', 'TABASCO', 'TABASCO', 56479],
      ['C000619', 'ESTHER LILIANA SERAFIN ANGLES', 'REFACCIONARIA', 'TABASCO', 'DOMICILIO DE ENTREGA', 0],
      ['C000627', 'BELLANIRA MUÑOZ DIAZ', 'REFACCIONARIA', 'TABASCO', 'DOMICILIO DE ENTREGA', 0],
      ['C000643', 'SABINO AGUSTIN ROJAS SANTIAGO', 'REFACCIONARIA', 'OAXACA', 'OAXACA', 102557.43],
      ['C000652', 'FELIPE DE JESUS DIAZ GARNICA', 'REFACCIONARIA', 'OAXACA', 'TEOTITLAN DE FLORES MAGON CENTRO', 0],
      ['C000653', 'RIGOBERTO VICTORIA MENDOZA', 'REFACCIONARIA', 'OAXACA', 'LA PENA', 0],
      ['C000657', 'ALFREDO REYES NUÑEZ', 'REFACCIONARIA', 'TABASCO', 'LA ESCALERA', 0],
      ['C000668', 'JOSE REFUGIO VALENZUELA JIMENEZ', 'REFACCIONARIA', 'JALISCO', 'JALISCO', 0],
      ['C000678', 'VELOZ MOTOCICLETAS', 'DEALER', 'OAXACA', 'PUEBLO NUEVO', 0],
      ['C000749', 'JCV TDT MOTOR CYCLE', 'DEALER', 'CHIAPAS', 'COMITAN', 39125.23],
      ['C000751', 'FRANKLIN REYES TARACENA', 'REFACCIONARIA', 'TABASCO', 'BENITO JUAREZ', 15661.06],
      ['C000764', 'MARTHA CECILIA ROBLES VAZQUEZ', 'REFACCIONARIA', 'OAXACA', 'ACALA CENTRO', 424138.76],
      ['C000779', 'EDER RODOLFO ARAGON FLORES', 'REFACCIONARIA', 'OAXACA', 'OAXACA', 0],
      ['C000832', 'LETICIA RODRIGUEZ MAYORGA', 'REFACCIONARIA', 'CHIAPAS', 'CHIAPAS', 41149.45],
      ['C000874', 'MARIO ANTONIO SANTIAGO', 'REFACCIONARIA', 'OAXACA', 'OAXACA', 0],
      ['C000889', 'YOLANDA GARCIA SARAO', 'CSA', 'CHIAPAS', 'CHIAPAS', 0],
      ['C000930', 'JUAN IGNACIO ROSALES ACEVEDO', 'CSA', 'OAXACA', 'OAXACA', 13545.67],
      ['C000950', 'LEONARDO ORTIZ CRUZ', 'REFACCIONARIA', 'OAXACA', 'OAXACA', 0],
      ['C000951', 'LORENZA REGALADO PARADA', 'REFACCIONARIA', 'OAXACA', 'OAXACA', 0],
      ['C000953', 'CORPORATIVO BLALHU', 'DEALER', 'CHIAPAS', 'PRUDENCIO MOSCOSO PASTRANA', 35618.37],
      ['C000956', 'JUAN LOPEZ HERNANDEZ', 'REFACCIONARIA', 'CHIAPAS', 'CHIAPAS', 43438.39],
      ['C000962', 'CANDELARIA SANTIZ LOPEZ', 'REFACCIONARIA', 'CHIAPAS', 'OCOSINGO SANTIZ PG', 20930.53],
      ['C000966', 'GABRIEL HERNANDEZ JIMENEZ', 'REFACCIONARIA', 'TABASCO', 'TABASCO', 10482.95],
      ['C000970', 'TOMAS CORDOVA RODRIGUEZ', 'REFACCIONARIA', 'TABASCO', 'TABASCO', 0],
      ['C000983', 'VIRIDIANA MERINO DE LOS SANTOS', 'CSA', 'CHIAPAS', 'CHIAPAS', 0],
      ['C001018', 'ANTONIA RODRIGUEZ RAMOS', 'REFACCIONARIA', 'OAXACA', 'OAXACA', 0],
      ['C001033', 'CRISANTO SALAZAR RUIZ', 'REFACCIONARIA', 'TABASCO', 'TABASCO', 0],
      ['C001034', 'ELISEO SERAFIN MORALES', 'REFACCIONARIA', 'TABASCO', 'TABASCO', 68869.97],
      ['C001035', 'LIMBER EVANNIE OCHOA AGUILAR', 'REFACCIONARIA', 'CHIAPAS', 'CHIAPAS', 0],
      ['C001049', 'VIDAL NOLBERTO ARECHIGA PEREZCHICA', 'REFACCIONARIA', 'JALISCO', 'JALISCO', 0],
      ['C001053', 'JESSICA IVONNE FLORES MORENO', 'REFACCIONARIA', 'TABASCO', 'TABASCO', 9932.95],
      ['C001068', 'MARCO ANTONIO LOPEZ AYUSO', 'REFACCIONARIA', 'OAXACA', 'OAXACA', 0],
      ['C001084', 'GERARDO JOSE MELCHOR GONZALEZ', 'REFACCIONARIA', 'OAXACA', 'DIERECCION DE ENTREGA', 0],
      ['C001105', 'SILVESTRE ANTONIO RAMON ROSAS MORALES', 'REFACCIONARIA', 'CHIAPAS', 'DOMICILLIO DE ENTREGA', 0],
      ['C001125', 'AGUSTIN HERNANDEZ ALVAREZ', 'REFACCIONARIA', 'OAXACA', 'PUTLA DE GUERRERO CENTRO', 0],
      ['C001126', 'JOAQUIN ROSENDO CRUZ RODRIGUEZ', 'REFACCIONARIA', 'OAXACA', 'DOMICILIO DE ENTREGA', 0],
      ['C001167', 'AMAIRANI MOGUEL FERRERA', 'REFACCIONARIA', 'TAMAULIPAS', 'ENTREGA', 0],
      ['C001168', 'MARIA ISABEL RUÍZ VAZQUEZ', 'REFACCIONARIA', 'CHIAPAS', 'ENTREGA', 0],
    ] as [string, string, string, string, string, number][]
  ).map(([code, name, clientType, state, municipality, monthlyAvg]) => ({
    code,
    name,
    clientType,
    state,
    municipality,
    monthlyAvg,
  }));

  const SAMPLE_INVENTORY = (
    [
      ['01160508', 'ARANDELA BLOQUEO', 348, 2.1],
      ['01160717', 'SEGURO DE BLOQUEO', 14, 2.1],
      ['01170111', 'BALERO DE BOLAS', 62, 73.61],
      ['01190205', 'ARANDELA PRESION', 70, 1.4],
      ['03100335', 'BALERO DE AGUJAS', 238, 32.33],
      ['03170109', 'PERNO', 15, 5.0],
      ['14151021', 'RETEN DE ACEITE 30 X 17 X 6', 6, 12.88],
      ['15161069', 'GOMAS', 81, 4.83],
      ['16151066', 'TUERCA DE RAYO', 15915, 3.22],
      ['18201044', 'FOCO 12V 10W R 10W', 32, 13.19],
      ['20201029', 'FOCO 12V 21/5W', 26, 20.24],
      ['22151106', 'TAMBOR DE FRENO RE175 Y RE205', 46, 653.24],
    ] as [string, string, number, number][]
  ).map(([code, description, available, listPrice]) => ({code, description, available, listPrice}));

  const SAMPLE_RECEIVABLES = [
    {serie: 'ENTREFAC', docNumber: '5150888', clientCode: 'C000167', clientName: 'RODOLFO GOMEZ ALARCON', amount: 1515.03, docDate: '2026-11-17', dueDate: '17/11/2026', reference: 'MDVORC000167262700112', docClass: 'Entregas', advisor: 'Alberto Macal', proforma: '', extraCols: {}},
    {serie: 'ENTREFAC', docNumber: '5149414', clientCode: 'C000678', clientName: 'VELOZ MOTOCICLETAS', amount: 31.17, docDate: '2026-11-06', dueDate: '06/11/2026', reference: '', docClass: 'Entregas', advisor: 'Alberto Macal', proforma: '', extraCols: {}},
    {serie: 'ENTREFAC', docNumber: '5151020', clientCode: 'C000339', clientName: 'MOTOSHOP TABASCO', amount: 8420.5, docDate: '2026-11-19', dueDate: '19/11/2026', reference: 'MDVORC000339262700201', docClass: 'Entregas', advisor: 'Alberto Macal', proforma: '', extraCols: {}},
    {serie: 'ENTREGA', docNumber: '197573', clientCode: 'C000618', clientName: 'AGUSTIN REYES VALENCIA', amount: 21000.0, docDate: '2024-10-03', dueDate: '03/10/2024', reference: '', docClass: 'Entregas', advisor: 'Alberto Macal', proforma: '', extraCols: {}},
  ];

  const SAMPLE_SHIPMENTS = [
    {carrier: 'PAQUETE EXPRESS', guide: 'TLC01WW2435217', tracking: '381258463652', shipDate: '2026-11-20', clientCode: 'C000339', clientName: 'MOTOSHOP TABASCO', reference: 'PL-188292 E-5149141', status: 'EN RUTA', boxes: '1', recipient: 'MOTOSHOP TABASCO AV', extraCols: {}},
    {carrier: 'PAQUETE EXPRESS', guide: 'TLC01WW2435223', tracking: '381258464002', shipDate: '2026-11-20', clientCode: 'C000832', clientName: 'LETICIA RODRIGUEZ MAYORGA', reference: 'PL-190407 E-5151069', status: 'EN RUTA', boxes: '7', recipient: 'LETICIA RODRIGUEZ MAYORGA', extraCols: {}},
    {carrier: 'PAQUETE EXPRESS', guide: 'TLC01WW2435226', tracking: '381258464713', shipDate: '2026-11-20', clientCode: 'C000618', clientName: 'AGUSTIN REYES VALENCIA', reference: 'PL-190415 E-5151071', status: 'EN RUTA', boxes: '2', recipient: 'AGUSTIN REYES VALENCIA', extraCols: {}},
    {carrier: 'PAQUETE EXPRESS', guide: 'TLC01WW2435731', tracking: '381258503359', shipDate: '2026-11-20', clientCode: 'C000479', clientName: 'MIQUEAS MARTINEZ LLANDEZ', reference: 'PL-190461 E-5151123', status: 'EN RUTA', boxes: '3', recipient: 'MIQUEAS MARTINEZ LLANDEZ', extraCols: {}},
  ];

  const SAMPLE_SALES = (
    [
      ['C000056', 'LIZBETH CORREA GARCIA', 'BAJAJ PLAYA VICENTE', 24852, 5232, 7412, 6104, 43600, 18252.09, 6768.7, 502.35, 19726, 45249.14, 54115.45, 51812.62, 6563.48],
      ['C000167', 'RODOLFO GOMEZ ALARCON', 'BAJAJ LOMA BONITA', 17287.67, 3639.51, 5155.97, 4246.1, 30329.25, 13672.77, 541, 3630.48, 0, 17844.25, 20716.39, 17844.25, 0],
      ['C000167', 'RODOLFO GOMEZ ALARCON', 'BAJAJ ISLA', 42403.73, 8927.1, 12646.73, 10414.95, 74392.5, 25085.91, 41669.45, 1119.6, 0, 67874.96, 76440.91, 75762.39, 7887.43],
      ['C000339', 'MOTOSHOP TABASCO', 'BAJAJ CARDENAS TABASCO', 31065, 6540, 9265, 7630, 54500, 20890.56, 0, 5518.23, 0, 26408.79, 46963.11, 45502.15, 19093.36],
      ['C000339', 'MOTOSHOP TABASCO', 'BAJAJ PALENQUE', 31065, 6540, 9265, 7630, 54500, 7959.04, 5585.1, 3301.67, 29981, 46826.81, 23021.46, 29602.06, 12756.25],
      ['C000339', 'MOTOSHOP TABASCO', 'BAJAJ VILLAHERMOSA', 86982, 18312, 25942, 21364, 152600, 47285.42, 23229.64, 14132.13, 0, 84647.19, 114162.82, 135796.05, 51148.86],
      ['C000339', 'MOTOSHOP TABASCO', 'BAJAJ COMALCALCO', 62130, 13080, 18530, 15260, 109000, 35604.05, 2371.7, 15458.77, 18497, 71931.52, 61654.39, 64499.49, 0],
      ['C000389', 'MILDRED YANIRA ROJAS MONTEJO', 'DIRECCION DE ENTREGA', 24852, 5232, 7412, 6104, 43600, 69603.21, 0, 0, 0, 69603.21, 78152.71, 69603.21, 0],
      ['C000447', 'ALEJANDRA DE LOS SANTOS SOLIS', 'BAJAJ CINTALAPA', 7766.25, 1635, 2316.25, 1907.5, 13625, 312.82, 0, 1822.53, 0, 2135.35, 1762.94, 2135.35, 0],
      ['C000479', 'MIQUEAS MARTINEZ LLANDEZ', 'DIRECCION DE ENTREGA', 24852, 5232, 7412, 6104, 43600, 0, 0, 0, 14400, 14400, 35817.1, 36887.86, 22487.86],
      ['C000618', 'AGUSTIN REYES VALENCIA', 'DOMICILIO ENTREGA', 0, 0, 0, 0, 0, 56479, 0, 0, 0, 56479, 63187.15, 56479, 0],
      ['C000643', 'SABINO AGUSTIN ROJAS SANTIAGO', 'DIRECCION ENTREGA', 49704, 10464, 14824, 12208, 87200, 102557.43, 0, 0, 0, 102557.43, 211923.81, 102557.43, 0],
      ['C000749', 'JCV TDT MOTOR CYCLE', 'BAJAJ COMITAN', 20875.68, 4394.88, 6226.08, 5127.36, 36624, 13969.08, 6513.04, 2669.71, 15973.4, 39125.23, 39232.93, 39125.23, 0],
      ['C000751', 'FRANKLIN REYES TARACENA', 'DIRECCION DE ENTREGA', 12426, 2616, 3706, 3052, 21800, 14988.86, 672.2, 0, 0, 15661.06, 33743.99, 15661.06, 0],
      ['C000764', 'MARTHA CECILIA ROBLES VAZQUEZ', 'DIRECCION ENTREGA', 93195, 19620, 27795, 22890, 163500, 424138.76, 0, 0, 0, 424138.76, 0, 424138.76, 0],
      ['C000832', 'LETICIA RODRIGUEZ MAYORGA', 'DIRECCION DE ENTREGA', 15532.5, 3270, 4632.5, 3815, 27250, 41149.45, 0, 0, 0, 41149.45, 74339.14, 41149.45, 0],
      ['C000930', 'JUAN IGNACIO ROSALES ACEVEDO', 'DIRECCION DE ENTREGA', 6213, 1308, 1853, 1526, 10900, 0, 9063.16, 4482.51, 0, 13545.67, 39320.66, 29815.96, 16270.29],
      ['C000953', 'CORPORATIVO BLALHU', 'BAJAJ SAN CRISTOBAL NORTE', 22988.1, 4839.6, 6856.1, 5646.2, 40330, 10489.97, 0, 767.4, 0, 11257.37, 11942.03, 11377.37, 120],
      ['C000956', 'JUAN LOPEZ HERNANDEZ', 'DIRECCION DE ENTREGA', 43491, 9156, 12971, 10682, 76300, 43438.39, 0, 0, 0, 43438.39, 83326.1, 44474.46, 1036.07],
      ['C000962', 'CANDELARIA SANTIZ LOPEZ', 'OCOSINGO SANTIZ PG', 31065, 6540, 9265, 7630, 54500, 20930.53, 0, 0, 0, 20930.53, 116113.42, 20930.53, 0],
      ['C000966', 'GABRIEL HERNANDEZ JIMENEZ', 'DIRECCION DE ENTREGA', 15656.76, 3296.16, 4669.56, 3845.52, 27468, 10482.95, 0, 0, 0, 10482.95, 30017.93, 10482.95, 0],
      ['C001034', 'ELISEO SERAFIN MORALES', 'DIRECCION DE ENTREGA', 24852, 5232, 7412, 6104, 43600, 67594.77, 1275.2, 0, 0, 68869.97, 99353.07, 68869.97, 0],
      ['C001053', 'JESSICA IVONNE FLORES MORENO', 'DIRECCION DE ENTREGA', 12426, 2616, 3706, 3052, 21800, 9932.95, 0, 0, 0, 9932.95, 28960.93, 24600.74, 14667.79],
    ] as [string, string, string, number, number, number, number, number, number, number, number, number, number, number, number, number][]
  ).map(([clientCode, clientName, branch, oRef, oMan, oDes, oLub, oTot, rRef, rMan, rDes, rLub, rTot, pIng, pPrep, pNoPag]) => ({
    clientCode,
    clientName,
    branch,
    oRef,
    oMan,
    oDes,
    oLub,
    oTot,
    rRef,
    rMan,
    rDes,
    rLub,
    rTot,
    pIng,
    pPrep,
    pNoPag,
    extraCols: {},
  }));

  // ---------- Estado Global en Memoria + Persistencia Local ----------
  const State: any = {
    tab: 'existencias',
    themeMode: localStorage.getItem(LS_KEYS.THEME) || 'AUTO',
    auth: {activated: false, loggedIn: false, isDemo: false, demoExpiresAt: 0, fullName: '', email: '', username: '', pinHash: '', activationKey: ''},
    mdusSeq: 1,
    clients: [],
    inventory: [],
    receivables: [],
    shipments: [],
    sales: [],
    desglose: [],
    meta: {},

    exSub: 'CONSULTA',
    exSingleCli: '',
    exSingleDisc: '',
    exSingleQ: '',
    exBatchCli: '',
    exBatchDisc: '',
    exBatchText: '',
    batchRes: null,
    pubQ: '',
    pubName: '',
    pubPhone: '',
    pubComments: '',
    pubCart: new Map(),

    cobSub: 'FILTRO',
    cobPeriod: 'ALL',
    cobDays: [],
    cobStart: '',
    cobEnd: '',
    cobMonth: '',
    cobSerie: 'ENTREFAC',
    cobSearch: '',
    cobRes: null,
    cobExtraSheets: [],
    mailPayMode: 'SINGLE',
    mailPaste: '',
    mailRes: null,

    envPeriod: 'ALL',
    envCarrier: 'ALL',
    envDate: '',
    envMonth: '',
    envSearch: '',
    envApplied: false,
    envGroups: [],

    venSub: 'MAIN',
    venQ: '',
    venAmt: 'ALL',
    venOp: 'LT',
    venCustomVal: '',
    venExpanded: new Set(),
    dgCli: 'ALL',
    dgCat: 'ALL',
    dgState: 'ALL',
    dgSort: 'TOTAL',
    dgDesc: true,
    dgExpand: false,

    cliMode: 'NONE',
    cliType: 'ALL',
    cliState: 'ALL',
    cliLevel: 'ALL',
  };

  let demoTimerId: any = null;

  // ---------- Utilidades Generales y Formateo ----------
  const norm = (s: any) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  const esc = (s: any) => String(s || '').replace(/[&<>"']/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c] || c));
  const money = (n: any) => '$' + (Number.isFinite(+n) ? +n : 0).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  const numVal = (v: any) => {
    const n = parseFloat(String(v ?? '').replace(/[^0-9.\-]/g, ''));
    return Number.isFinite(n) ? n : 0;
  };
  const pctInt = (r: number, o: number) => (o > 0 ? Math.round((r / o) * 100) : 0);
  const todayISO = () => new Date().toISOString().slice(0, 10);
  const currentYM = () => todayISO().slice(0, 7);
  const nowStamp = () => new Date().toLocaleString('es-MX');

  function excelDateToISO(raw: any) {
    if (raw === null || raw === undefined || raw === '') return '';
    if (raw instanceof Date && !isNaN(raw.getTime())) return raw.toISOString().slice(0, 10);
    const s = String(raw).trim();
    const n = Number(s);
    if (!isNaN(n) && n > 20000 && n < 90000) {
      const dt = new Date(Math.round((n - 25569) * 86400 * 1000));
      return dt.toISOString().slice(0, 10);
    }
    const iso = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (iso) return iso[0];
    const dmy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
    if (dmy) return `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;
    return s.slice(0, 10);
  }
  function formatDMY(raw: any) {
    const iso = excelDateToISO(raw);
    const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : iso;
  }
  function normalizeClientCode(raw: any) {
    const c = String(raw || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!c) return '';
    if (/^C\d+$/.test(c)) return 'C' + c.slice(1).padStart(6, '0');
    if (/^\d+$/.test(c)) return 'C' + c.padStart(6, '0');
    return c;
  }
  const toast: ((msg: string) => void) & {_t?: any} = (msg: string) => {
    const el = document.getElementById('toastEl');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add('hidden'), 2800);
  };

  // ---------- Seguridad y Autenticación (Exacto a AuthSecurityManager) ----------
  function normalizeMdUserCode(raw: any) {
    const s = String(raw || '').trim().toUpperCase();
    if (!s) return '';
    if (s === ADMIN_MASTER_USER || s === 'DEMO') return s;
    const m1 = s.match(/^MDUS[-_\s]*(\d+)$/);
    if (m1) return 'MDUS-' + String(Math.max(1, parseInt(m1[1], 10) || 1)).padStart(3, '0');
    const m2 = s.match(/^(\d+)$/);
    if (m2) return 'MDUS-' + String(Math.max(1, parseInt(m2[1], 10) || 1)).padStart(3, '0');
    return s;
  }
  function legacyCompatHash(str: string) {
    let h1 = 0x811c9dc5 >>> 0;
    let h2 = 0x01000193 >>> 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul((h1 ^ ch) >>> 0, 0x01000193) >>> 0;
      h2 = (Math.imul(h2, 31) + ch + i * 17) >>> 0;
    }
    return (h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0')).toUpperCase();
  }
  function computeActivationKey(fullName: string, email: string, username: string) {
    const u = normalizeMdUserCode(username);
    const seed = `${norm(fullName)}|${norm(email)}|${u}|REFACCIONES_MD_2026`;
    const raw = legacyCompatHash(seed);
    return `MD-${raw.slice(0, 4)}-${raw.slice(4, 8)}`;
  }
  function isValidActivationKey(entered: string, fullName: string, email: string, username: string) {
    const c = String(entered || '').trim().toUpperCase();
    if (!c) return false;
    return c === computeActivationKey(fullName, email, username) || c === ADMIN_MASTER_KEY;
  }
  async function hashPinSecure(pin: string) {
    const clean = String(pin || '').trim();
    const saltBytes = new Uint8Array(16);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(saltBytes);
    else for (let i = 0; i < 16; i++) saltBytes[i] = Math.floor(Math.random() * 256);
    const saltHex = Array.from(saltBytes, (b) => b.toString(16).padStart(2, '0')).join('');
    if (window.crypto && crypto.subtle) {
      const enc = new TextEncoder();
      const key = await crypto.subtle.importKey('raw', enc.encode(clean), 'PBKDF2', false, ['deriveBits']);
      const bits = await crypto.subtle.deriveBits({name: 'PBKDF2', salt: saltBytes, iterations: 100000, hash: 'SHA-256'}, key, 256);
      const hashHex = Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, '0')).join('');
      return `PBKDF2$${saltHex}$${hashHex}`;
    }
    return `COMPAT$${saltHex}$${legacyCompatHash(saltHex + '|' + clean)}`;
  }
  async function verifyPinSecure(pin: string, stored: string) {
    const clean = String(pin || '').trim();
    if (!clean || !stored) return false;
    const parts = stored.split('$');
    if (parts.length !== 3) return false;
    if (parts[0] === 'PBKDF2' && window.crypto && crypto.subtle) {
      const matches = parts[1].match(/.{2}/g);
      if (!matches) return false;
      const saltBytes = new Uint8Array(matches.map((h) => parseInt(h, 16)));
      const enc = new TextEncoder();
      const key = await crypto.subtle.importKey('raw', enc.encode(clean), 'PBKDF2', false, ['deriveBits']);
      const bits = await crypto.subtle.deriveBits({name: 'PBKDF2', salt: saltBytes, iterations: 100000, hash: 'SHA-256'}, key, 256);
      const hashHex = Array.from(new Uint8Array(bits), (b) => b.toString(16).padStart(2, '0')).join('');
      return hashHex === parts[2];
    }
    if (parts[0] === 'COMPAT') return legacyCompatHash(parts[1] + '|' + clean) === parts[2];
    return false;
  }
  function activeUserSignature() {
    if (State.auth.isDemo) return 'MODO DEMO (2h)';
    if (State.auth.username) return State.auth.fullName ? `${State.auth.fullName} (${State.auth.username})` : State.auth.username;
    return 'Alberto Macal';
  }

  // ---------- Persistencia LocalStorage ----------
  function buildDesgloseFallback(salesRows: any[], clientsList: any[]) {
    const cMap = new Map(clientsList.map((c) => [c.code.toUpperCase(), c]));
    return salesRows.map((r) => {
      const cm = cMap.get(r.clientCode.toUpperCase());
      return {
        clientCode: r.clientCode,
        clientName: r.clientName,
        branch: r.branch,
        state: (cm && cm.state) || 'SIN ESTADO',
        bgp2w: r.rRef || 0,
        bgp3w: r.rMan || 0,
        advance: r.rDes || 0,
        bgo: r.rLub || 0,
      };
    });
  }
  function loadLocalData() {
    const readJ = (k: string, def: any) => {
      try {
        const v = localStorage.getItem(k);
        return v ? JSON.parse(v) : def;
      } catch {
        return def;
      }
    };
    State.auth = readJ(LS_KEYS.AUTH, State.auth);
    State.mdusSeq = parseInt(localStorage.getItem(LS_KEYS.MDUS_SEQ) || '1', 10) || 1;
    State.clients = readJ(LS_KEYS.CLIENTS, null) || [...DEFAULT_CLIENTS];
    State.inventory = readJ(LS_KEYS.INVENTORY, null) || [...SAMPLE_INVENTORY];
    State.receivables = readJ(LS_KEYS.RECEIVABLES, null) || [...SAMPLE_RECEIVABLES];
    State.shipments = readJ(LS_KEYS.SHIPMENTS, null) || [...SAMPLE_SHIPMENTS];
    State.sales = readJ(LS_KEYS.SALES, null) || [...SAMPLE_SALES];
    State.desglose = readJ(LS_KEYS.DESGLOSE, null) || buildDesgloseFallback(State.sales, State.clients);
    State.meta = readJ(LS_KEYS.META, null) || {
      exMeta: 'Muestra (12 cód.) · Sube tu .xlsx cada 2 días',
      exActStamp: '',
      cobMeta: 'Muestra cargada · Sube tu Excel diario',
      envMeta: 'Muestra cargada · Sube reporte diario (último semestre)',
      venMeta: 'Muestra cargada · Sube Avance Diario .xlsx',
      venPeriodLabel: 'Muestra / Base',
      exHub: 'Muestra inicial (12 códigos)',
      cobHub: 'Muestra inicial (4 documentos)',
      envHub: 'Muestra inicial (4 guías)',
      venHub: 'Muestra inicial (23 sucursales)',
      cliUpdated: `Precargada (${State.clients.length} clientes)`,
      cliLastAdded: '—',
      extraCob: 'Sucursal',
      extraEnv: 'Sucursal',
      extraVen: 'Sucursal',
      detCob: [],
      detEnv: [],
      detVen: [],
    };
    State.cobStart = todayISO();
    State.cobEnd = todayISO();
    State.cobMonth = currentYM();
    State.envDate = todayISO();
    State.envMonth = currentYM();
  }
  function saveKey(lsKey: string, val: any) {
    localStorage.setItem(lsKey, JSON.stringify(val));
  }

  // ---------- Tema Claro / Oscuro / Auto ----------
  function isCurrentlyDark() {
    if (State.themeMode === 'DARK') return true;
    if (State.themeMode === 'LIGHT') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
  function applyTheme() {
    const dark = isCurrentlyDark();
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.getElementById('metaThemeColor')?.setAttribute('content', dark ? '#09172B' : '#091E3A');
    const btn = document.getElementById('themeToggleBtn');
    if (btn) btn.textContent = dark ? '☀️' : '🌙';
  }
  function setThemeMode(mode: string) {
    State.themeMode = mode;
    localStorage.setItem(LS_KEYS.THEME, mode);
    applyTheme();
    toast('Tema cambiado a ' + (mode === 'AUTO' ? 'Auto' : mode === 'DARK' ? 'Oscuro' : 'Claro'));
  }
  function toggleThemeQuick() {
    setThemeMode(isCurrentlyDark() ? 'LIGHT' : 'DARK');
  }
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (State.themeMode === 'AUTO') applyTheme();
    });
  }

  // ---------- Compartir por Menú Nativo (Web Share API + Portapapeles) ----------
  async function shareViaSystemMenu(text: string, title = 'Refacciones MD') {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(text);
    } catch (_) {}
    if (navigator.share) {
      try {
        await navigator.share({title, text});
        return;
      } catch (e: any) {
        if (e && e.name === 'AbortError') return;
      }
    }
    toast('Texto copiado al portapapeles (listo para pegar en WhatsApp/Correo)');
  }
  async function copyText(text: string, msg = 'Copiado al portapapeles') {
    try {
      if (navigator.clipboard) await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    toast(msg);
  }

  // ---------- Control de Sesión y Login ----------
  function isSessionValid() {
    if (!State.auth.loggedIn) return false;
    if (State.auth.isDemo) return Date.now() < (State.auth.demoExpiresAt || 0);
    return State.auth.activated && !!State.auth.username;
  }
  function startDemoWatcher() {
    clearInterval(demoTimerId);
    if (!State.auth.isDemo || !State.auth.loggedIn) return;
    demoTimerId = setInterval(() => {
      if (!State.auth.isDemo || !State.auth.loggedIn) {
        clearInterval(demoTimerId);
        return;
      }
      if (Date.now() >= State.auth.demoExpiresAt) {
        State.auth.isDemo = false;
        State.auth.loggedIn = false;
        State.auth.demoExpiresAt = 0;
        saveKey(LS_KEYS.AUTH, State.auth);
        toast('El Modo Demo de 2 horas ha finalizado');
        renderAuthOrApp();
      } else {
        updateTopBar();
      }
    }, 15000);
  }
  function renderAuthOrApp() {
    const loginGate = document.getElementById('loginGate');
    const mainApp = document.getElementById('mainApp');
    if (!loginGate || !mainApp) return;
    if (!isSessionValid()) {
      mainApp.classList.add('hidden');
      loginGate.classList.remove('hidden');
      const uIn = document.getElementById('loginUser') as HTMLInputElement | null;
      if (uIn && !uIn.value && State.auth.username && State.auth.username !== 'DEMO') uIn.value = State.auth.username;
      const badgeEl = document.getElementById('loginStatusBadge');
      if (badgeEl) badgeEl.textContent = State.auth.activated && State.auth.username ? State.auth.username : 'Master / Demo';
      const subEl = document.getElementById('loginSubtitle');
      if (subEl) {
        subEl.textContent =
          State.auth.activated && State.auth.username
            ? `Usuario activado: ${State.auth.fullName} (${State.auth.username}). Ingresa tu Usuario y tu PIN, o prueba el Modo Demo por 2 horas.`
            : 'Ingresa con tu Usuario y PIN (Usuario Master AMACAL o cuenta activada MDUS), activa tu llave o usa el Modo Demo por 2 horas.';
      }
    } else {
      loginGate.classList.add('hidden');
      mainApp.classList.remove('hidden');
      updateTopBar();
      renderNavigation();
      renderTabContent();
      startDemoWatcher();
    }
  }
  function switchLoginView(showActivate: boolean) {
    document.getElementById('loginSignInCard')?.classList.toggle('hidden', showActivate);
    document.getElementById('loginActivateCard')?.classList.toggle('hidden', !showActivate);
    if (showActivate) {
      const uEl = document.getElementById('actUsername') as HTMLInputElement | null;
      if (uEl && !uEl.value) uEl.value = `MDUS-${String(State.mdusSeq).padStart(3, '0')}`;
    }
  }
  function togglePinVis(id: string) {
    const el = document.getElementById(id) as HTMLInputElement | null;
    if (el) el.type = el.type === 'password' ? 'text' : 'password';
  }
  async function submitLogin() {
    const normUser = normalizeMdUserCode((document.getElementById('loginUser') as HTMLInputElement)?.value);
    const pinEl = document.getElementById('loginPin') as HTMLInputElement | null;
    const pin = (pinEl?.value || '').trim();
    if (!normUser || !pin) return toast('Ingresa tu Usuario y tu PIN');
    if (normUser === ADMIN_MASTER_USER && pin === ADMIN_MASTER_PIN) {
      State.auth = {
        ...State.auth,
        activated: true,
        loggedIn: true,
        isDemo: false,
        demoExpiresAt: 0,
        username: ADMIN_MASTER_USER,
        fullName: State.auth.fullName || 'Alberto Macal (Master)',
        email: State.auth.email || ADMIN_CONTACT_EMAIL,
        pinHash: await hashPinSecure(ADMIN_MASTER_PIN),
      };
      saveKey(LS_KEYS.AUTH, State.auth);
      if (pinEl) pinEl.value = '';
      toast('Sesión Master iniciada (AMACAL)');
      return renderAuthOrApp();
    }
    if (!State.auth.activated || !State.auth.username) {
      return toast('Usa AMACAL con PIN 9937, activa tu llave MDUS o entra en Modo Demo');
    }
    if (normUser !== normalizeMdUserCode(State.auth.username)) {
      return toast('El usuario no coincide con el usuario registrado');
    }
    const ok = await verifyPinSecure(pin, State.auth.pinHash);
    if (!ok) return toast('PIN incorrecto');
    State.auth.loggedIn = true;
    State.auth.isDemo = false;
    State.auth.demoExpiresAt = 0;
    saveKey(LS_KEYS.AUTH, State.auth);
    if (pinEl) pinEl.value = '';
    toast(`Bienvenido, ${State.auth.fullName || State.auth.username}`);
    renderAuthOrApp();
  }
  function startDemoSession() {
    State.clients = [...DEFAULT_CLIENTS];
    State.inventory = [...SAMPLE_INVENTORY];
    State.receivables = [...SAMPLE_RECEIVABLES];
    State.shipments = [...SAMPLE_SHIPMENTS];
    State.sales = [...SAMPLE_SALES];
    State.desglose = buildDesgloseFallback(State.sales, State.clients);
    State.meta.exMeta = 'Modo Demo · Catálogo de muestra';
    State.meta.venPeriodLabel = 'Demo (Muestra)';
    State.auth = {
      ...State.auth,
      loggedIn: true,
      isDemo: true,
      demoExpiresAt: Date.now() + DEMO_DURATION_MS,
      username: 'DEMO',
      fullName: 'Usuario Demo',
    };
    saveKey(LS_KEYS.CLIENTS, State.clients);
    saveKey(LS_KEYS.INVENTORY, State.inventory);
    saveKey(LS_KEYS.RECEIVABLES, State.receivables);
    saveKey(LS_KEYS.SHIPMENTS, State.shipments);
    saveKey(LS_KEYS.SALES, State.sales);
    saveKey(LS_KEYS.DESGLOSE, State.desglose);
    saveKey(LS_KEYS.META, State.meta);
    saveKey(LS_KEYS.AUTH, State.auth);
    toast('Modo Demo activo por 2 horas con datos de muestra');
    renderAuthOrApp();
  }
  function shareActivationRequest() {
    const name = (document.getElementById('actFullName') as HTMLInputElement).value.trim();
    const email = (document.getElementById('actEmail') as HTMLInputElement).value.trim();
    const uEl = document.getElementById('actUsername') as HTMLInputElement;
    const u = normalizeMdUserCode(uEl.value) || `MDUS-${String(State.mdusSeq).padStart(3, '0')}`;
    uEl.value = u;
    if (!name || !email) return toast('Completa Nombre completo, Correo y Usuario primero');
    const msg = [
      '*Solicitud de Llave de Activación · Refacciones MD*',
      `Nombre completo: *${name}*`,
      `Correo electrónico: *${email}*`,
      `Usuario solicitado: *${u}*`,
      `Referencia de registro: ${computeActivationKey(name, email, u)}`,
    ].join('\n');
    shareViaSystemMenu(msg, `Solicitud de Llave de Activación - ${u}`);
  }
  function emailActivationRequest() {
    const name = (document.getElementById('actFullName') as HTMLInputElement).value.trim();
    const email = (document.getElementById('actEmail') as HTMLInputElement).value.trim();
    const uEl = document.getElementById('actUsername') as HTMLInputElement;
    const u = normalizeMdUserCode(uEl.value) || `MDUS-${String(State.mdusSeq).padStart(3, '0')}`;
    uEl.value = u;
    if (!name || !email) return toast('Completa Nombre completo, Correo y Usuario primero');
    const msg = `*Solicitud de Llave de Activación · Refacciones MD*\nNombre: ${name}\nCorreo: ${email}\nUsuario: ${u}`;
    copyText(msg, 'Abriendo correo...');
    window.location.href = `mailto:${ADMIN_CONTACT_EMAIL}?subject=${encodeURIComponent('Solicitud de Llave de Activación - ' + u)}&body=${encodeURIComponent(msg)}`;
  }
  async function completeActivation() {
    const fullName = (document.getElementById('actFullName') as HTMLInputElement).value.trim();
    const email = (document.getElementById('actEmail') as HTMLInputElement).value.trim();
    const username = normalizeMdUserCode((document.getElementById('actUsername') as HTMLInputElement).value);
    const key = (document.getElementById('actKey') as HTMLInputElement).value.trim().toUpperCase();
    const p1 = (document.getElementById('actPin1') as HTMLInputElement).value.trim();
    const p2 = (document.getElementById('actPin2') as HTMLInputElement).value.trim();
    if (!fullName || !email || !username) return toast('Ingresa Nombre completo, Correo y Usuario');
    if (!isValidActivationKey(key, fullName, email, username)) return toast('Llave de activación no válida para este usuario y correo');
    if (!/^\d{4,8}$/.test(p1)) return toast('El PIN debe tener entre 4 y 8 dígitos numéricos');
    if (p1 !== p2) return toast('La confirmación del PIN no coincide');
    State.auth = {
      activated: true,
      loggedIn: true,
      isDemo: false,
      demoExpiresAt: 0,
      fullName,
      email,
      username,
      pinHash: await hashPinSecure(p1),
      activationKey: key,
    };
    const m = username.match(/^MDUS-(\d+)$/);
    if (m) {
      State.mdusSeq = Math.max(State.mdusSeq, parseInt(m[1], 10) + 1);
      localStorage.setItem(LS_KEYS.MDUS_SEQ, String(State.mdusSeq));
    }
    saveKey(LS_KEYS.AUTH, State.auth);
    toast(`Aplicación activada para ${username}`);
    renderAuthOrApp();
  }
  function logoutSession() {
    clearInterval(demoTimerId);
    State.auth.loggedIn = false;
    State.auth.isDemo = false;
    State.auth.demoExpiresAt = 0;
    saveKey(LS_KEYS.AUTH, State.auth);
    closeModal();
    toast('Sesión cerrada · Ingresa con tu Usuario y PIN');
    renderAuthOrApp();
  }

  // ---------- Navegación ----------
  const NAV_TABS = [
    {id: 'existencias', label: 'Existencias', ico: '🔍'},
    {id: 'cobranza', label: 'Cobranza', ico: '🧾'},
    {id: 'envios', label: 'Envíos', ico: '🚚'},
    {id: 'ventas', label: 'Ventas', ico: '📊'},
    {id: 'clientes', label: 'Clientes', ico: '👥'},
    {id: 'cargas', label: 'Cargas', ico: '☁️'},
  ];
  function updateTopBar() {
    let badge = 'Local';
    if (State.auth.isDemo) {
      const rem = Math.max(0, Math.ceil((State.auth.demoExpiresAt - Date.now()) / 60000));
      badge = `DEMO · ${rem} min`;
    } else if (State.auth.username) {
      badge = State.auth.username;
    }
    const ub = document.getElementById('topUserBadge');
    if (ub) ub.textContent = badge;
    const cc = document.getElementById('topClientsCount');
    if (cc) cc.textContent = String(State.clients.length);
  }
  function renderNavigation() {
    const makeBtns = () =>
      NAV_TABS.map(
        (t) => `
      <button class="nav-btn ${State.tab === t.id ? 'active' : ''}" onclick="selectTab('${t.id}')">
        <span class="ico">${t.ico}</span><span>${t.label}</span>
      </button>`,
      ).join('');
    const nb = document.getElementById('navBar');
    if (nb) nb.innerHTML = makeBtns();
    const nr = document.getElementById('navRail');
    if (nr) nr.innerHTML = makeBtns();
  }
  function selectTab(id: string) {
    State.tab = id;
    renderNavigation();
    renderTabContent();
    const tc = document.getElementById('tabContent');
    if (tc) tc.scrollTop = 0;
  }

  // ---------- Helpers de UI Reutilizables ----------
  function clientOptionsHtml(selected = '', emptyLabel = '-- Sin cliente asignado --', emptyVal = '') {
    const sorted = [...State.clients].sort((a, b) => a.code.localeCompare(b.code));
    return (
      `<option value="${esc(emptyVal)}" ${selected === emptyVal ? 'selected' : ''}>${esc(emptyLabel)}</option>` +
      sorted.map((c) => `<option value="${esc(c.code)}" ${selected === c.code ? 'selected' : ''}>${esc(c.code)} · ${esc(c.name)}</option>`).join('')
    );
  }
  function parseExtraList(csv: string) {
    const a = String(csv || '').split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);
    return a.length ? a : ['Sucursal'];
  }
  function extractExtraCols(rowObj: Record<string, any>, wanted: string[]) {
    const out: Record<string, string> = {};
    const entries = Object.entries(rowObj).map(([k, v]) => [norm(k), String(v ?? '').trim()]);
    for (const w of wanted) {
      const nw = norm(w);
      if (!nw) continue;
      const hit = entries.find(([k]) => k === nw) || entries.find(([k]) => k.includes(nw));
      if (hit && hit[1] && !/^#(N\/A|N\/D)$/i.test(hit[1])) out[w] = hit[1];
    }
    return out;
  }
  function extraBadgeHtml(extra: Record<string, string>) {
    const entries = Object.entries(extra || {}).filter(([, v]) => v);
    if (!entries.length) return '';
    return `<div style="margin-top:4px"><span class="badge b-info">${esc(entries.map(([k, v]) => `${k}: ${v}`).join(' · '))}</span></div>`;
  }

  // ---------- Renderizador Principal de Pestañas ----------
  function renderTabContent() {
    const root = document.getElementById('tabContent');
    if (!root) return;
    switch (State.tab) {
      case 'existencias':
        root.innerHTML = renderExistencias();
        break;
      case 'cobranza':
        root.innerHTML = renderCobranza();
        break;
      case 'envios':
        root.innerHTML = renderEnvios();
        break;
      case 'ventas':
        root.innerHTML = renderVentas();
        break;
      case 'clientes':
        root.innerHTML = renderClientes();
        break;
      case 'cargas':
        root.innerHTML = renderCargas();
        break;
    }
  }

  /* ============================================================================
     1. EXISTENCIAS (Consulta Individual, Lote 100, Link Clientes + HTML Offline)
  ============================================================================ */
  function renderExistencias() {
    const actLbl = State.meta.exActStamp ? `ACT: ${State.meta.exActStamp}` : 'ACT: No Actualizado';
    const header = `
      <div class="legend-banner">
        <div><b>Última carga (Existencias):</b> <span style="color:var(--muted)">${esc(State.meta.exMeta || '')}</span></div>
        <span class="badge b-info">${esc(actLbl)}</span>
      </div>
      <div class="seg-tabs">
        <button class="seg-tab ${State.exSub === 'CONSULTA' ? 'active' : ''}" onclick="State.exSub='CONSULTA';renderTabContent()">Consulta</button>
        <button class="seg-tab ${State.exSub === 'LOTE' ? 'active' : ''}" onclick="State.exSub='LOTE';renderTabContent()">Por Lote (100)</button>
        <button class="seg-tab ${State.exSub === 'PUBLICO' ? 'active' : ''}" onclick="State.exSub='PUBLICO';renderTabContent()">Link Clientes</button>
      </div>`;

    if (State.exSub === 'CONSULTA') {
      const disc = Math.min(100, Math.max(0, numVal(State.exSingleDisc)));
      const cli = State.clients.find((c: any) => c.code === State.exSingleCli);
      const cliLbl = cli ? `${cli.code} - ${cli.name}` : '';
      const qN = norm(State.exSingleQ);
      const matches = qN ? State.inventory.filter((it: any) => norm(it.code + ' ' + it.description).includes(qN)).slice(0, 40) : [];
      const listHtml = !qN
        ? `<div class="empty-box"><b>Escribe un código o nombre de refacción</b><div style="font-size:12.5px;margin-top:4px">Regla: Disponible solo con más de 1 pieza · Cliente: ${esc(cliLbl || 'Sin cliente')}</div></div>`
        : !matches.length
          ? `<div class="empty-box">Sin coincidencias para "${esc(State.exSingleQ)}"</div>`
          : matches
              .map((it: any, idx: number) => {
                const ok = it.available > 1;
                const descP = it.listPrice * ((100 - disc) / 100);
                const ivaP = descP * 1.16;
                const msg = [
                  '*Consulta de refacción Refacciones MD*',
                  ...(cliLbl ? [`Cliente: *${cliLbl}*`] : []),
                  `Código: *${it.code}*`,
                  `Descripción: ${it.description}`,
                  disc > 0
                    ? `Descuento: *${disc}%*\nPrecio c/desc. (s/IVA): *${money(descP)}*\nPrecio c/desc. e IVA (16%): *${money(ivaP)}*`
                    : `Precio c/IVA (16%): *${money(ivaP)}*`,
                  `Estatus: *${ok ? 'DISPONIBLE' : 'NO DISPONIBLE POR EL MOMENTO'}*`,
                ].join('\n');
                (window as any)['_exMsg_' + idx] = msg;
                return `<div class="card ${ok ? 'green' : 'amber'}">
              <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start">
                <div>
                  <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                    <span class="mono" style="font-weight:800;color:var(--primary)">${esc(it.code)}</span>
                    <span class="badge ${ok ? 'b-ok' : 'b-warn'}">${ok ? `DISPONIBLE (${it.available} pzas)` : `NO DISP. (${it.available} pza)`}</span>
                  </div>
                  <div style="font-weight:700;margin:4px 0">${esc(it.description)}</div>
                  <div style="font-size:12px;color:var(--muted)">P. Lista: ${money(it.listPrice)} → c/IVA (16%): ${money(ivaP)}</div>
                </div>
                <div class="head-font" style="font-weight:800;font-size:20px">${money(disc > 0 ? descP : ivaP)}</div>
              </div>
              <div class="grid-2" style="margin-top:10px">
                <button class="btn btn-sec btn-sm" onclick="copyText(window['_exMsg_${idx}'],'Texto copiado')">📋 Copiar p/ Cliente</button>
                <button class="btn btn-green btn-sm" onclick="shareViaSystemMenu(window['_exMsg_${idx}'],'Consulta · ${esc(it.code)}')">📤 Compartir Cliente</button>
              </div>
            </div>`;
              })
              .join('');

      return (
        header +
        `<div class="split-2">
        <div class="card">
          <label class="field-lbl">Cliente para cotización (A-Z)</label>
          <select class="sel" style="margin-bottom:8px" onchange="State.exSingleCli=this.value;renderTabContent()">${clientOptionsHtml(State.exSingleCli)}</select>
          <label class="field-lbl">Descuento sobre precio de lista (%)</label>
          <input class="inp" type="number" step="0.5" placeholder="0 (sin descuento)" value="${esc(State.exSingleDisc)}" oninput="State.exSingleDisc=this.value" style="margin-bottom:8px" />
          <label class="field-lbl">Buscar código o descripción</label>
          <input class="inp" type="search" placeholder="Ej. 01170111, balero, reten..." value="${esc(State.exSingleQ)}" oninput="State.exSingleQ=this.value;renderTabContent()" />
        </div>
        <div>${listHtml}</div>
      </div>`
      );
    }

    if (State.exSub === 'LOTE') {
      const res = State.batchRes;
      const resHtml = !res
        ? `<div class="empty-box"><b>Pega un listado de códigos y pulsa Cotizar Lote</b><div style="font-size:12px;margin-top:4px">Soporta: 01170111 2, 01160508 x5 o 14151021, 3</div></div>`
        : `
          ${res.clientLabel ? `<div class="legend-banner"><b>Cliente cotizado:</b><span>${esc(res.clientLabel)}</span></div>` : ''}
          <div class="kpi-row">
            <div class="kpi-box" style="border-top-color:var(--green)"><div class="kpi-val" style="color:var(--green-text)">${res.avail.length}</div><div class="kpi-lbl">Disponibles</div></div>
            <div class="kpi-box" style="border-top-color:var(--red)"><div class="kpi-val" style="color:var(--red-text)">${res.unavail.length}</div><div class="kpi-lbl">No disp.</div></div>
            <div class="kpi-box"><div class="kpi-val" style="color:var(--primary)">${money(res.totalCot)}</div><div class="kpi-lbl">${res.discPct > 0 ? `Cotiz (-${res.discPct}%)` : 'Cotización'}</div></div>
          </div>
          <div class="card green">
            <div class="sec-head"><h3 class="sec-title">Disponibles (${res.avail.length})</h3><span class="badge b-ok">Calculado s/ existencia</span></div>
            ${
              res.avail
                .map(
                  (a: any) => `<div class="subcard">
              <div style="display:flex;justify-content:space-between;gap:8px">
                <div>
                  <span class="mono" style="font-weight:800;color:var(--primary)">${esc(a.code)}</span>
                  <span class="badge ${a.reqQty > a.stock ? 'b-warn' : 'b-ok'}">Stock: ${a.stock} (Cot: ${a.billQty})</span>
                  <div style="font-weight:700;font-size:13.5px;margin-top:3px">${esc(a.desc)}</div>
                  <div style="font-size:11.5px;color:var(--muted)">Unit c/IVA: ${money(a.unitPrice)} × ${a.billQty}</div>
                </div>
                <div class="head-font" style="font-weight:800;font-size:18px">${money(a.subtotal)}</div>
              </div>
            </div>`,
                )
                .join('') || `<div style="font-size:12.5px;color:var(--muted)">Ningún código disponible.</div>`
            }
            ${res.avail.length ? `<button class="btn btn-sec btn-sm" style="width:100%" onclick="generateBatchPng()">🖼️ Generar Imagen de Cotización</button>` : ''}
          </div>
          ${
            res.unavail.length
              ? `<div class="card amber">
            <div class="sec-head"><h3 class="sec-title">No Disponibles / Faltantes (${res.unavail.length})</h3><span class="badge b-warn">Reporte p/ Correo</span></div>
            ${res.unavail.map((u: any) => `<div class="subcard"><b class="mono" style="color:var(--primary)">${esc(u.code)}</b> · Cant: ${u.reqQty} · <span class="badge b-neutral">Stock: ${u.stock}</span><div style="font-size:12px;color:var(--muted)">${esc(u.desc)}</div></div>`).join('')}
            <button class="btn btn-pri btn-sm" style="width:100%" onclick="openUnavailMailModal()">✉️ Preparar Correo de No Disponibles</button>
          </div>`
              : ''
          }
          <div class="card purple">
            <div class="sec-head"><h3 class="sec-title">Listado Simple para Mí</h3><span class="badge b-purple">Código + Cantidad</span></div>
            <textarea class="txa mono" readonly style="min-height:74px;margin-bottom:8px">${esc(res.mySimpleListText)}</textarea>
            <div class="grid-2">
              <button class="btn btn-sec btn-sm" onclick="copyText(State.batchRes.mySimpleListText,'Listado copiado')">📋 Copiar</button>
              <button class="btn btn-purple btn-sm" onclick="shareViaSystemMenu(State.batchRes.mySimpleListText,'Listado Códigos')">📤 Compartir</button>
            </div>
          </div>
          <div class="card cyan">
            <div class="sec-head"><h3 class="sec-title">Listado Simple para Cliente</h3></div>
            <textarea class="txa mono" readonly style="min-height:94px;margin-bottom:8px">${esc(res.simpleWaText)}</textarea>
            <div class="grid-2">
              <button class="btn btn-sec btn-sm" onclick="copyText(State.batchRes.simpleWaText,'Listado simple copiado')">📋 Copiar Listado</button>
              <button class="btn btn-green btn-sm" onclick="shareViaSystemMenu(State.batchRes.simpleWaText,'Cotización · Refacciones MD')">📤 Compartir</button>
            </div>
          </div>`;

      return (
        header +
        `<div class="split-2">
        <div class="card">
          <label class="field-lbl">Cliente para cotización (A-Z)</label>
          <select class="sel" style="margin-bottom:8px" onchange="State.exBatchCli=this.value">${clientOptionsHtml(State.exBatchCli)}</select>
          <label class="field-lbl">Descuento sobre precio de lista (%)</label>
          <input class="inp" type="number" placeholder="0 (sin descuento)" value="${esc(State.exBatchDisc)}" oninput="State.exBatchDisc=this.value" style="margin-bottom:8px" />
          <label class="field-lbl">Pega hasta 100 códigos</label>
          <textarea class="txa mono" placeholder="01170111 2&#10;01160508 x5" oninput="State.exBatchText=this.value" style="margin-bottom:10px">${esc(State.exBatchText)}</textarea>
          <div class="grid-2">
            <button class="btn btn-pri" onclick="processBatchQuote()">Cotizar Lote</button>
            <button class="btn btn-sec" onclick="State.exBatchText='';State.batchRes=null;renderTabContent()">Limpiar</button>
          </div>
        </div>
        <div>${resHtml}</div>
      </div>`
      );
    }

    const pq = norm(State.pubQ);
    const pubMatches = pq ? State.inventory.filter((it: any) => norm(it.code + ' ' + it.description).includes(pq)).slice(0, 30) : [];
    const cartItems = Array.from(State.pubCart.values()) as any[];
    const orderText = buildPublicOrderText();
    return (
      header +
      `<div class="split-50">
      <div>
        <div class="card cyan">
          <div class="sec-head"><h3 class="sec-title">Catálogo Público (Sin Precios / Stock)</h3><span class="badge b-info">Link Clientes</span></div>
          <p style="font-size:12px;color:var(--muted);margin:0 0 8px 0">Exporta un HTML offline para que tus clientes armen su pedido o arma el listado aquí mismo.</p>
          <button class="btn btn-pri btn-sm" style="width:100%;margin-bottom:10px" onclick="downloadStandalonePublicHtml()">⬇️ Descargar HTML Público Offline</button>
          <input class="inp" type="search" placeholder="Buscar código o descripción..." value="${esc(State.pubQ)}" oninput="State.pubQ=this.value;renderTabContent()" />
        </div>
        ${pubMatches
          .map((it: any) => {
            const ok = it.available > 1;
            return `<div class="card ${ok ? 'green' : 'amber'}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <div><span class="mono" style="font-weight:800;color:var(--primary)">${esc(it.code)}</span> <span class="badge ${ok ? 'b-ok' : 'b-warn'}">${ok ? 'DISPONIBLE' : 'NO DISP.'}</span><div style="font-weight:700;margin-top:3px">${esc(it.description)}</div></div>
              <button class="btn btn-pri btn-sm" onclick="addToPublicCart('${esc(it.code)}')">+ Sumar</button>
            </div>
          </div>`;
          })
          .join('')}
      </div>
      <div class="card green">
        <div class="sec-head"><h3 class="sec-title">Listado de Piezas (${cartItems.length})</h3><button class="btn btn-sec btn-sm" onclick="State.pubCart.clear();renderTabContent()">Limpiar</button></div>
        ${
          cartItems.length
            ? cartItems
                .map(
                  (c: any) => `<div class="subcard" style="display:flex;justify-content:space-between;align-items:center;gap:8px">
          <div><b class="mono">${esc(c.code)}</b> · ${esc(c.desc)}<div style="font-size:11.5px;color:var(--muted)">${c.available ? 'Disponible' : 'No disponible por el momento'}</div></div>
          <div style="display:flex;align-items:center;gap:4px">
            <button class="btn btn-sec btn-sm" onclick="updPublicCart('${esc(c.code)}',-1)">-</button>
            <b style="padding:0 6px">${c.qty}</b>
            <button class="btn btn-sec btn-sm" onclick="updPublicCart('${esc(c.code)}',1)">+</button>
          </div>
        </div>`,
                )
                .join('')
            : `<div style="font-size:12.5px;color:var(--muted);margin-bottom:8px">Aún no has agregado piezas.</div>`
        }
        <div class="grid-2" style="margin-bottom:8px">
          <input class="inp" placeholder="Tu Nombre" value="${esc(State.pubName)}" oninput="State.pubName=this.value" />
          <input class="inp" placeholder="Teléfono" value="${esc(State.pubPhone)}" oninput="State.pubPhone=this.value" />
        </div>
        <textarea class="txa" placeholder="Comentarios opcionales..." oninput="State.pubComments=this.value" style="min-height:56px;margin-bottom:8px">${esc(State.pubComments)}</textarea>
        <textarea class="txa mono" readonly style="min-height:105px;margin-bottom:8px">${esc(orderText)}</textarea>
        <button class="btn btn-green" style="width:100%" onclick="if(!State.pubCart.size)toast('Agrega al menos una pieza');else shareViaSystemMenu(buildPublicOrderText(),'Solicitud de Refacciones')">📤 Compartir Pedido</button>
      </div>
    </div>`
    );
  }

  function processBatchQuote() {
    const lines = State.exBatchText.split(/\r?\n/).map((s: string) => s.trim()).filter(Boolean).slice(0, 100);
    if (!lines.length) return toast('Pega al menos un código');
    const disc = Math.min(100, Math.max(0, numVal(State.exBatchDisc)));
    const discFactor = (100 - disc) / 100;
    const invMap = new Map(State.inventory.map((i: any) => [i.code.toUpperCase(), i]));
    const cli = State.clients.find((c: any) => c.code === State.exBatchCli);
    const cliLbl = cli ? `${cli.code} - ${cli.name}` : '';
    const agg = new Map<string, number>();
    for (const line of lines) {
      const clean = line.replace(/[,;\t]+/g, ' ').trim();
      const mx = clean.match(/^([A-Za-z0-9\-]+)\s*[xX*]\s*(\d+)$/);
      const msp = clean.match(/^([A-Za-z0-9\-]+)\s+(\d+)$/);
      let code: string;
      let qty = 1;
      if (mx) {
        code = mx[1].toUpperCase();
        qty = Math.max(1, parseInt(mx[2], 10) || 1);
      } else if (msp) {
        code = msp[1].toUpperCase();
        qty = Math.max(1, parseInt(msp[2], 10) || 1);
      } else {
        code = clean.split(/\s+/)[0].toUpperCase();
      }
      agg.set(code, (agg.get(code) || 0) + qty);
    }
    const avail: any[] = [];
    const unavail: any[] = [];
    const availWa: string[] = [];
    const unavailWa: string[] = [];
    let totalCot = 0;
    for (const [code, reqQty] of agg.entries()) {
      const it: any = invMap.get(code);
      const stock = it ? it.available : 0;
      const listPrice = it ? it.listPrice : 0;
      const discountedPrice = listPrice * discFactor;
      const unitPrice = discountedPrice * 1.16;
      const desc = it ? it.description : 'No disponible';
      if (it && stock > 1) {
        const billQty = Math.min(reqQty, stock);
        const missingQty = Math.max(0, reqQty - stock);
        const sub = billQty * unitPrice;
        totalCot += sub;
        avail.push({code, desc, reqQty, stock, billQty, missingQty, listPrice, discountedPrice, unitPrice, discPct: disc, subtotal: sub});
        availWa.push(`${code} - ${desc} - DISPONIBLE - Precio c/IVA: ${money(unitPrice)}`);
        if (missingQty > 0) {
          unavail.push({code, desc, reqQty: missingQty, stock, partial: true});
          unavailWa.push(`${code} - ${desc} - NO DISPONIBLE (Faltan ${missingQty})`);
        }
      } else {
        unavail.push({code, desc, reqQty, stock, partial: false});
        unavailWa.push(`${code}${desc !== 'No disponible' ? ' - ' + desc : ''} - NO DISPONIBLE`);
      }
    }
    const ordered = [...availWa, ...unavailWa].map((l, i) => `${i + 1}. ${l}`).join('\n');
    const simpleWaText = `*Revisión de códigos Refacciones MD${disc > 0 ? ` (Desc. ${disc}% sobre precio lista)` : ''}*${cliLbl ? `\nCliente: *${cliLbl}*` : ''}\n\n${ordered}\n\nPrecios calculados con descuento e IVA del 16% incluido. Las existencias pueden variar.`;
    const mySimpleListText = (avail.length ? avail.map((a) => `${a.code} ${a.billQty}`) : Array.from(agg.entries()).map(([k, v]) => `${k} ${v}`)).join('\n');
    State.batchRes = {clientLabel: cliLbl, discPct: disc, totalCot, avail, unavail, simpleWaText, mySimpleListText};
    renderTabContent();
  }
  function addToPublicCart(code: string) {
    const it = State.inventory.find((i: any) => i.code === code);
    if (!it) return;
    const cur = State.pubCart.get(code);
    State.pubCart.set(code, {code: it.code, desc: it.description, qty: (cur ? cur.qty : 0) + 1, available: it.available > 1});
    toast(`Agregado: ${it.code}`);
    renderTabContent();
  }
  function updPublicCart(code: string, d: number) {
    const cur = State.pubCart.get(code);
    if (!cur) return;
    if (cur.qty + d <= 0) State.pubCart.delete(code);
    else cur.qty += d;
    renderTabContent();
  }
  function buildPublicOrderText() {
    const items = Array.from(State.pubCart.values()) as any[];
    return [
      '*Solicitud de Refacciones - Refacciones MD*',
      `Fecha y hora de solicitud: ${nowStamp()}`,
      ...(State.pubName.trim() ? [`Nombre: ${State.pubName.trim()}`] : []),
      ...(State.pubPhone.trim() ? [`Contacto: ${State.pubPhone.trim()}`] : []),
      '',
      ...(items.length
        ? items.map((x, i) => `${i + 1}. Código: *${x.code}* · ${x.desc} | Cant: *${x.qty}* | ${x.available ? 'Disponible' : 'No disponible por el momento'}`)
        : ['(Sin piezas agregadas)']),
      ...(State.pubComments.trim() ? ['', `Comentarios: ${State.pubComments.trim()}`] : []),
      '',
      State.meta.exActStamp ? `ACT: ${State.meta.exActStamp}` : 'ACT: No Actualizado',
    ].join('\n');
  }
  function openUnavailMailModal() {
    const r = State.batchRes;
    if (!r || !r.unavail.length) return;
    const body =
      `Buen día,\n\nComparto el listado de códigos no disponibles / faltantes:\n\n` +
      r.unavail.map((u: any, i: number) => `${i + 1}. ${u.code} · ${u.desc} | Solicitado: ${u.reqQty} | Stock: ${u.stock}`).join('\n') +
      `\n\nGenerado por: ${activeUserSignature()}`;
    (window as any)._unavailBody = body;
    openModal(`
      <div class="sec-head"><h3 class="sec-title">Correo de No Disponibles</h3><button class="btn btn-sec btn-sm" onclick="closeModal()">✕</button></div>
      <textarea class="txa mono" readonly style="min-height:170px;margin-bottom:10px">${esc(body)}</textarea>
      <div class="grid-2">
        <button class="btn btn-sec" onclick="copyText(window._unavailBody,'Correo copiado')">📋 Copiar</button>
        <a class="btn btn-pri" href="mailto:?subject=${encodeURIComponent('Códigos No Disponibles · Refacciones MD')}&body=${encodeURIComponent(body)}">✉️ Enviar Correo</a>
      </div>`);
  }
  function generateBatchPng() {
    const r = State.batchRes;
    if (!r) return;
    const c = document.createElement('canvas');
    const w = 780;
    const h = 190 + r.avail.length * 62 + 50;
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#EEF2F7';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#091E3A';
    ctx.fillRect(0, 0, w, 92);
    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText('REFACCIONES MD · COTIZACIÓN POR LOTE', 24, 30);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(r.clientLabel || 'Cliente General', 24, 64);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#4ADE80';
    ctx.fillText(money(r.totalCot), w - 24, 64);
    ctx.textAlign = 'left';
    let y = 112;
    r.avail.forEach((a: any, i: number) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(20, y, w - 40, 52);
      ctx.fillStyle = '#0B5ED7';
      ctx.fillRect(20, y, 6, 52);
      ctx.fillStyle = '#0B5ED7';
      ctx.font = 'bold 14px monospace';
      ctx.fillText(`${i + 1}. ${a.code} (${a.billQty} pzas)`, 36, y + 22);
      ctx.fillStyle = '#10223B';
      ctx.font = '13px sans-serif';
      ctx.fillText(a.desc.slice(0, 55), 36, y + 42);
      ctx.textAlign = 'right';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText(money(a.subtotal), w - 34, y + 32);
      ctx.textAlign = 'left';
      y += 62;
    });
    ctx.fillStyle = '#5A6E89';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText(`Generado: ${nowStamp()} · ${activeUserSignature()} · Las existencias pueden variar.`, 24, h - 18);
    const url = c.toDataURL('image/png');
    openModal(`<div class="sec-head"><h3 class="sec-title">Cotización PNG</h3><button class="btn btn-sec btn-sm" onclick="closeModal()">✕</button></div>
      <img src="${url}" style="width:100%;border-radius:12px;border:1px solid var(--border);margin-bottom:10px"/>
      <div class="grid-2">
        <a class="btn btn-pri" download="Cotizacion_Lote_RefaccionesMD.png" href="${url}">⬇️ Descargar PNG</a>
        <button class="btn btn-sec" onclick="window.print()">🖨️ Imprimir / PDF</button>
      </div>`);
  }
  function downloadStandalonePublicHtml() {
    const rows = State.inventory.map((it: any) => [it.code, it.description, it.available > 1 ? 2 : 0]);
    const actText = State.meta.exActStamp ? `ACT: ${State.meta.exActStamp}` : 'ACT: No Actualizado';
    const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>Disponibilidad · Refacciones MD</title><style>body{font-family:system-ui,sans-serif;background:#eef2f7;margin:0;padding:16px}.card{background:#fff;border-radius:14px;padding:14px;border-left:6px solid #0b5ed7;margin-bottom:12px}input{width:100%;padding:10px;border-radius:10px;border:1px solid #cbd5e1;box-sizing:border-box}</style></head>
<body><div class="card"><h2>CONSULTA DE DISPONIBILIDAD · REFACCIONES MD</h2><small>${esc(actText)}</small><input id="q" placeholder="Buscar código o refacción..." oninput="f()"/></div><div id="r"></div>
<script>const EX=${JSON.stringify(rows)};function f(){const q=document.getElementById('q').value.toLowerCase().trim();const o=document.getElementById('r');o.innerHTML='';if(!q)return;EX.filter(x=>(x[0]+' '+x[1]).toLowerCase().includes(q)).slice(0,30).forEach(x=>{const d=document.createElement('div');d.className='card';d.innerHTML='<b>'+x[0]+'</b> - '+(x[2]>1?'<span style="color:green">DISPONIBLE</span>':'<span style="color:#b45309">NO DISPONIBLE</span>')+'<div>'+x[1]+'</div>';o.appendChild(d);});}<\/script></body></html>`;
    downloadBlob(html, 'text/html', `Catalogo_Publico_RefaccionesMD_${todayISO()}.html`);
    toast('HTML público offline descargado');
  }

  /* ============================================================================
     2. COBRANZA (Filtro Documentos + Concentrado XLSX + Tabla para Correo)
  ============================================================================ */
  function renderCobranza() {
    const header = `
      <div class="legend-banner"><div><b>Última carga (Cobranza):</b> <span style="color:var(--muted)">${esc(State.meta.cobMeta || '')}</span></div></div>
      <div class="seg-tabs">
        <button class="seg-tab ${State.cobSub === 'FILTRO' ? 'active' : ''}" onclick="State.cobSub='FILTRO';renderTabContent()">Documentos por Cobrar</button>
        <button class="seg-tab ${State.cobSub === 'CORREO' ? 'active' : ''}" onclick="State.cobSub='CORREO';renderTabContent()">Tabla para Correo</button>
      </div>`;

    if (State.cobSub === 'FILTRO') {
      const periodBlock =
        State.cobPeriod === 'ALL'
          ? ''
          : State.cobPeriod === 'DAY'
            ? `
        <div class="grid-2" style="margin-bottom:8px">
          <div><label class="field-lbl">Inicio</label><input class="inp" type="date" value="${esc(State.cobStart)}" onchange="State.cobStart=this.value"/></div>
          <div><label class="field-lbl">Fin</label><input class="inp" type="date" value="${esc(State.cobEnd)}" onchange="State.cobEnd=this.value"/></div>
        </div>
        <button class="btn btn-sec btn-sm" style="width:100%;margin-bottom:6px" onclick="addCobDays()">+ Agregar Día / Rango (máx. 6)</button>
        <div class="chip-scroll">${State.cobDays.map((d: string) => `<button class="chip active" onclick="State.cobDays=State.cobDays.filter(x=>x!=='${d}');renderTabContent()">${formatDMY(d)} ✕</button>`).join('')}</div>
      `
            : `<div style="margin-bottom:8px"><label class="field-lbl">Mes (YYYY-MM)</label><input class="inp" type="month" value="${esc(State.cobMonth)}" onchange="State.cobMonth=this.value"/></div>`;

      const res = State.cobRes;
      const resHtml = !res
        ? `<div class="empty-box">Configura tus filtros y pulsa <b>Aplicar Filtro y Generar</b>.</div>`
        : !res.allFiltered.length
          ? `<div class="empty-box">No hay documentos para tus clientes con ese filtro.</div>`
          : `
          <div class="kpi-row">
            <div class="kpi-box"><div class="kpi-val">${res.grouped.length}</div><div class="kpi-lbl">Clientes</div></div>
            <div class="kpi-box" style="border-top-color:var(--cyan)"><div class="kpi-val">${res.allFiltered.length}</div><div class="kpi-lbl">Documentos</div></div>
            <div class="kpi-box" style="border-top-color:var(--green)"><div class="kpi-val" style="color:var(--primary)">${money(res.totalAmount)}</div><div class="kpi-lbl">Total</div></div>
          </div>
          <div class="grid-2" style="margin-bottom:8px">
            <button class="btn btn-sec btn-sm" onclick="exportCobConcentradoXlsx()">⬇️ Concentrado .xlsx</button>
            <button class="btn btn-pri btn-sm" onclick="addCobExtraSheet()">+ Hoja Nueva</button>
          </div>
          ${State.cobExtraSheets.length ? `<div class="chip-scroll">${State.cobExtraSheets.map((s: any, i: number) => `<button class="chip active" onclick="State.cobExtraSheets.splice(${i},1);renderTabContent()">${esc(s.tabName)} ✕</button>`).join('')}</div>` : ''}
          <div class="grid-2" style="margin-bottom:10px">
            <button class="btn btn-pri btn-sm" onclick="openCobMailTableModal(-1)">📊 Tabla p/ Correo</button>
            <button class="btn btn-green btn-sm" onclick="shareViaSystemMenu(State.cobRes.allWaText,'Documentos por cobrar')">📤 Compartir Listado</button>
          </div>
          ${res.grouped
            .map(
              (g: any, gi: number) => `<div class="card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
              <div><span class="mono" style="font-weight:800;color:var(--primary)">${esc(g.code)}</span><div style="font-weight:700">${esc(g.name)}</div><div style="font-size:11.5px;color:var(--muted)">${g.docs.length} doc(s) · Más antiguo a más nuevo</div></div>
              <div class="head-font" style="font-weight:800;font-size:20px;color:var(--primary)">${money(g.total)}</div>
            </div>
            ${g.docs
              .map(
                (d: any) => `<div class="divider"></div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <div><b>${esc(d.docNumber)}</b> <span style="font-size:12px;color:var(--muted)">· ${esc(d.docDate)}</span>
                ${d.reference ? `<div class="mono" style="font-size:11.5px;color:${/^MDVOR/i.test(d.reference) ? 'var(--mdvor);font-weight:800' : 'var(--muted)'}">${/^MDVOR/i.test(d.reference) ? esc(d.reference) : 'Ref: ' + esc(d.reference)}</div>` : ''}
                ${extraBadgeHtml(d.extraCols)}
              </div>
              <b>${money(d.amount)}</b>
            </div>`,
              )
              .join('')}
            <div class="grid-2" style="margin-top:10px">
              <button class="btn btn-sec btn-sm" onclick="openCobMailTableModal(${gi})">📊 Tabla</button>
              <button class="btn btn-green btn-sm" onclick="shareViaSystemMenu(State.cobRes.grouped[${gi}].waText,'Cobranza · ${esc(g.code)}')">📤 Compartir</button>
            </div>
          </div>`,
            )
            .join('')}`;

      return (
        header +
        `<div class="split-2">
        <div class="card">
          <div class="seg-tabs">
            <button class="seg-tab ${State.cobPeriod === 'ALL' ? 'active' : ''}" onclick="State.cobPeriod='ALL';renderTabContent()">TODO</button>
            <button class="seg-tab ${State.cobPeriod === 'DAY' ? 'active' : ''}" onclick="State.cobPeriod='DAY';renderTabContent()">POR DÍA</button>
            <button class="seg-tab ${State.cobPeriod === 'MONTH' ? 'active' : ''}" onclick="State.cobPeriod='MONTH';renderTabContent()">POR MES</button>
          </div>
          ${periodBlock}
          <div class="grid-2" style="margin-bottom:10px">
            <div><label class="field-lbl">Serie</label>
              <select class="sel" onchange="State.cobSerie=this.value">
                ${['ENTREFAC', 'ALL', 'ENTREGA', 'ENTKTM'].map((s) => `<option value="${s}" ${State.cobSerie === s ? 'selected' : ''}>${s === 'ALL' ? 'Todas' : s}</option>`).join('')}
              </select>
            </div>
            <div><label class="field-lbl">Cliente</label><input class="inp" placeholder="Cód/Nombre" value="${esc(State.cobSearch)}" oninput="State.cobSearch=this.value"/></div>
          </div>
          <button class="btn btn-pri" style="width:100%" onclick="runCobFilter()">Aplicar Filtro y Generar</button>
        </div>
        <div>${resHtml}</div>
      </div>`
      );
    }

    const mr = State.mailRes;
    return (
      header +
      `
      <div class="card purple">
        <div class="sec-head"><h3 class="sec-title">Tabla limpia para Outlook / Gmail</h3><span class="badge b-info">Sin Fecha vencimiento</span></div>
        <div class="seg-tabs">
          <button class="seg-tab ${State.mailPayMode === 'SINGLE' ? 'active' : ''}" onclick="State.mailPayMode='SINGLE';if(State.mailPaste)buildMailTable();else renderTabContent()">Un solo pago (varias entregas)</button>
          <button class="seg-tab ${State.mailPayMode === 'PER_DOC' ? 'active' : ''}" onclick="State.mailPayMode='PER_DOC';if(State.mailPaste)buildMailTable();else renderTabContent()">Un pago por cada entrega</button>
        </div>
        <textarea class="txa mono" placeholder="Pega filas tabuladas desde Excel (sin encabezados)..." oninput="State.mailPaste=this.value" style="margin-bottom:10px">${esc(State.mailPaste)}</textarea>
        <div class="grid-2">
          <button class="btn btn-pri" onclick="buildMailTable()">Generar Tabla</button>
          <button class="btn btn-sec" onclick="State.mailPaste='';State.mailRes=null;renderTabContent()">Limpiar</button>
        </div>
      </div>
      ${
        mr
          ? `<div class="card green">
        <div class="sec-head"><h3 class="sec-title">Vista Previa (${mr.rows.length} filas)</h3><span class="badge b-ok">Total: ${money(mr.total)}</span></div>
        <div class="tbl-wrap" style="margin-bottom:10px">${mr.htmlTable}</div>
        <div class="grid-2">
          <button class="btn btn-pri btn-sm" onclick="copyHtmlTable(State.mailRes.plainText, State.mailRes.htmlTable)">📋 Copiar p/ Correo</button>
          <button class="btn btn-sec btn-sm" onclick="exportMailTableXlsx()">⬇️ Guardar .xlsx</button>
        </div>
      </div>`
          : ''
      }`
    );
  }

  function addCobDays() {
    const a = State.cobStart;
    const b = State.cobEnd || a;
    if (!a) return toast('Selecciona una fecha');
    const d1 = new Date(a + 'T00:00:00');
    const d2 = new Date(b + 'T00:00:00');
    const from = d1 <= d2 ? d1 : d2;
    const to = d1 <= d2 ? d2 : d1;
    const diff = Math.round((to.getTime() - from.getTime()) / 86400000) + 1;
    if (diff > 6) return toast('El rango máximo permitido es de 6 días');
    const set = new Set<string>(State.cobDays);
    for (let i = 0; i < diff; i++) {
      const dt = new Date(from.getTime() + i * 86400000).toISOString().slice(0, 10);
      if (!set.has(dt) && set.size >= 6) return toast('Máximo 6 días permitidos');
      set.add(dt);
    }
    State.cobDays = Array.from(set).sort();
    renderTabContent();
  }
  function runCobFilter() {
    const cMap = new Map<string, string>(State.clients.map((c: any) => [c.code.toUpperCase(), c.name]));
    const q = norm(State.cobSearch);
    const days = new Set<string>(State.cobDays);
    if (State.cobPeriod === 'DAY' && !days.size && State.cobStart) days.add(State.cobStart);
    const filtered = State.receivables
      .filter((r: any) => {
        if (!cMap.has(r.clientCode)) return false;
        if (State.cobSerie !== 'ALL' && r.serie.toUpperCase() !== State.cobSerie) return false;
        if (State.cobPeriod === 'DAY' && days.size && !days.has(r.docDate)) return false;
        if (State.cobPeriod === 'MONTH' && State.cobMonth && !r.docDate.startsWith(State.cobMonth)) return false;
        if (q && !norm(`${r.clientCode} ${r.clientName} ${cMap.get(r.clientCode) || ''}`).includes(q)) return false;
        return true;
      })
      .sort((a: any, b: any) => (a.docDate || '9999').localeCompare(b.docDate || '9999') || a.docNumber.localeCompare(b.docNumber));

    const gMap = new Map<string, any[]>();
    filtered.forEach((r: any) => {
      if (!gMap.has(r.clientCode)) gMap.set(r.clientCode, []);
      gMap.get(r.clientCode)!.push(r);
    });
    const grouped = Array.from(gMap.entries()).map(([code, docs]) => {
      const total = docs.reduce((s, d) => s + d.amount, 0);
      const name = cMap.get(code) || docs[0].clientName;
      const waText =
        `*Estado de entregas por cobrar · Refacciones MD*\nCliente: *${code} - ${name}*\nTotal: *${money(total)}*\n\n` +
        docs.map((d) => `• ${d.serie} *${d.docNumber}* (${d.docDate}${d.reference ? ` | Ref: ${d.reference}` : ''}): ${money(d.amount)}`).join('\n');
      return {code, name, docs, total, waText};
    });
    const totalAmount = filtered.reduce((s: number, d: any) => s + d.amount, 0);
    const periodLabel = State.cobPeriod === 'ALL' ? 'Todas las fechas' : State.cobPeriod === 'MONTH' ? State.cobMonth : Array.from(days).map(formatDMY).join(', ');
    const allWaText =
      `*Documentos por cobrar Refacciones MD (${periodLabel})*\nTotal: ${money(totalAmount)}\n\n` +
      filtered.map((r: any) => `${r.docNumber} | ${cMap.get(r.clientCode) || r.clientName} | ${money(r.amount)}`).join('\n');
    State.cobRes = {grouped, allFiltered: filtered, totalAmount, periodLabel, allWaText};
    renderTabContent();
  }
  function addCobExtraSheet() {
    if (!State.cobRes || !State.cobRes.allFiltered.length) return toast('Aplica un filtro primero');
    const tabName = ('Día ' + (State.cobDays[0] || todayISO())).slice(0, 31);
    State.cobExtraSheets = State.cobExtraSheets.filter((s: any) => s.tabName !== tabName).concat([{tabName, rows: [...State.cobRes.allFiltered]}]);
    toast(`Agregado en hoja nueva: "${tabName}"`);
    renderTabContent();
  }
  function exportCobConcentradoXlsx() {
    if (typeof XLSX === 'undefined') return toast('SheetJS no disponible (sin conexión para cargar CDN)');
    const base = State.cobRes && State.cobRes.allFiltered.length ? State.cobRes.allFiltered : State.receivables;
    if (!base.length) return toast('Sin documentos para exportar');
    const wb = XLSX.utils.book_new();
    const toAoA = (rows: any[], title: string) => {
      const aoa: any[][] = [[title], [], ['Código de cliente', 'Nombre del cliente', 'Serie', 'Nº documento', 'Fecha de documento', 'Fecha de vencimiento', 'Importe', 'Referencia', 'Clase de documento', 'Asesor', 'Proforma']];
      let gt = 0;
      rows.forEach((d) => {
        gt += d.amount;
        aoa.push([d.clientCode, d.clientName, d.serie, d.docNumber, formatDMY(d.docDate), d.dueDate, d.amount, d.reference, d.docClass, d.advisor, d.proforma]);
      });
      aoa.push(['', '', '', 'TOTAL GENERAL', '', '', gt]);
      aoa.push([], [`Generado: ${nowStamp()} · Usuario: ${activeUserSignature()}`]);
      return aoa;
    };
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(toAoA(base, 'Concentrado Por Cobrar')), 'Concentrado');
    State.cobExtraSheets.forEach((s: any) => XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(toAoA(s.rows, s.tabName)), s.tabName));
    XLSX.writeFile(wb, `Concentrado_PorCobrar_RefaccionesMD_${todayISO()}.xlsx`);
  }
  function openCobMailTableModal(grpIdx: number) {
    const rows = grpIdx === -1 ? State.cobRes.allFiltered : State.cobRes.grouped[grpIdx].docs;
    const lbl = grpIdx === -1 ? 'Concentrado' : State.cobRes.grouped[grpIdx].code;
    const total = rows.reduce((s: number, d: any) => s + d.amount, 0);
    const tblHtml =
      `<table class="md-table"><thead><tr><th>Serie</th><th>Entrega</th><th>Cliente</th><th>Fecha</th><th>Referencia</th><th class="num">Monto</th></tr></thead><tbody>` +
      rows.map((r: any) => `<tr><td>${esc(r.serie)}</td><td><b>${esc(r.docNumber)}</b></td><td>${esc(r.clientCode)} · ${esc(r.clientName)}</td><td>${esc(r.docDate)}</td><td>${esc(r.reference)}</td><td class="num"><b>${money(r.amount)}</b></td></tr>`).join('') +
      `</tbody><tfoot><tr><td colspan="5" class="num"><b>TOTAL</b></td><td class="num"><b>${money(total)}</b></td></tr></tfoot></table>`;
    (window as any)._tmpMailHtml = tblHtml;
    (window as any)._tmpMailPlain = rows.map((r: any) => `${r.serie}\t${r.docNumber}\t${r.clientCode} - ${r.clientName}\t${r.docDate}\t${r.reference}\t${money(r.amount)}`).join('\n');
    openModal(`<div class="sec-head"><h3 class="sec-title">Tabla para Correo · ${esc(lbl)}</h3><button class="btn btn-sec btn-sm" onclick="closeModal()">✕</button></div>
      <div class="tbl-wrap" style="margin-bottom:10px">${tblHtml}</div>
      <button class="btn btn-pri" style="width:100%" onclick="copyHtmlTable(window._tmpMailPlain, window._tmpMailHtml)">📋 Copiar Tabla para Correo</button>`);
  }
  function buildMailTable() {
    const lines = State.mailPaste
      .trim()
      .split(/\r?\n/)
      .map((l: string) => l.split('\t'))
      .filter((r: string[]) => r.some((c) => c.trim()));
    if (!lines.length) return toast('Pega las filas primero');
    const data = norm(lines[0][0]).includes('codigo de cliente') ? lines.slice(1) : lines;
    const hdrs = ['Código', 'Nombre', 'Serie', 'Nº Doc', 'Fecha', 'Importe', 'Referencia'];
    const idxMap = [0, 1, 2, 3, 4, 6, 7];
    let sum = 0;
    const rows = data.map((r: string[]) => {
      const imp = numVal(r[6] || '0');
      sum += imp;
      return idxMap.map((i) => (i === 6 ? money(imp) : (r[i] || '').trim()));
    });
    const bodyHtml = rows
      .map((r: string[], ri: number) => {
        const tr = `<tr>${r.map((c, ci) => `<td class="${ci === 5 ? 'num' : ''}">${esc(c)}</td>`).join('')}</tr>`;
        const sub = State.mailPayMode === 'PER_DOC' ? `<tr><td colspan="5" class="num"><b>SUBTOTAL ENTREGA ${esc(r[3] || String(ri + 1))}</b></td><td class="num"><b>${esc(r[5])}</b></td><td></td></tr>` : '';
        return tr + sub;
      })
      .join('');
    const fLbl = State.mailPayMode === 'PER_DOC' ? `TOTAL GENERAL (${rows.length} PAGOS)` : 'TOTAL UN SOLO PAGO';
    const htmlTable = `<table class="md-table"><thead><tr>${hdrs.map((h, i) => `<th class="${i === 5 ? 'num' : ''}">${h}</th>`).join('')}</tr></thead><tbody>${bodyHtml}</tbody><tfoot><tr><td colspan="5" class="num"><b>${fLbl}</b></td><td class="num"><b>${money(sum)}</b></td><td></td></tr></tfoot></table>`;
    const plainText = [hdrs.join('\t'), ...rows.map((r: string[]) => r.join('\t')), `\t\t\t\t${fLbl}\t${money(sum)}`].join('\n');
    State.mailRes = {rows, total: sum, htmlTable, plainText, hdrs};
    renderTabContent();
  }
  async function copyHtmlTable(plain: string, html: string) {
    try {
      if (navigator.clipboard && (window as any).ClipboardItem) {
        const CItem = (window as any).ClipboardItem;
        await navigator.clipboard.write([new CItem({'text/html': new Blob([html], {type: 'text/html'}), 'text/plain': new Blob([plain], {type: 'text/plain'})})]);
        return toast('Tabla copiada con formato — pégala en tu correo');
      }
    } catch (_) {}
    copyText(plain, 'Tabla copiada al portapapeles');
  }
  function exportMailTableXlsx() {
    if (!State.mailRes || typeof XLSX === 'undefined') return toast('Genera la tabla primero');
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([State.mailRes.hdrs, ...State.mailRes.rows]), 'TablaCorreo');
    XLSX.writeFile(wb, `Tabla_Correo_RefaccionesMD_${todayISO()}.xlsx`);
  }

  /* ============================================================================
     3. ENVÍOS (Estrella, Estafeta, Paquete Express · Último Semestre)
  ============================================================================ */
  function renderEnvios() {
    const carriers = ['ALL', ...Array.from(new Set<string>(State.shipments.map((s: any) => s.carrier))).sort()];
    const resHtml = !State.envApplied
      ? `<div class="empty-box">Presiona <b>Aplicar Filtro</b> para agrupar guías por cliente y fecha.</div>`
      : !State.envGroups.length
        ? `<div class="empty-box">No se encontraron guías con ese filtro (último semestre).</div>`
        : State.envGroups
            .map(
              (g: any, gi: number) => `<div class="card cyan">
        <div class="chip-scroll">
          ${g.carriers.map((c: string) => `<span class="badge b-info">${esc(c)}</span>`).join('')}
          <span class="badge b-neutral">${esc(g.date)}</span>
          ${g.items.length > 1 ? `<span class="badge b-warn">${g.items.length} guías agrupadas</span>` : ''}
          ${g.totalBoxes > 0 ? `<span class="badge b-ok">${g.totalBoxes} cajas</span>` : ''}
        </div>
        <div style="font-weight:700;font-size:15px">${esc(g.clientCode)} · ${esc(g.clientName)}</div>
        ${g.recipients.length ? `<div style="font-size:12px;color:var(--muted)">Destinatario: ${esc(g.recipients.join(' / '))}</div>` : ''}
        ${g.items
          .map(
            (it: any, idx: number) => `<div class="divider"></div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
            <div>
              <div class="mono" style="font-weight:800;font-size:13px;color:var(--primary)">${g.items.length > 1 ? `${idx + 1}. ` : ''}Guía: ${esc(it.guide)}</div>
              <div style="font-size:12px;color:var(--muted)">${esc(it.carrier)} · ${esc(it.reference || 'Sin ref.')}${it.boxes ? ` · ${it.boxes} caja(s)` : ''}</div>
              ${extraBadgeHtml(it.extraCols)}
            </div>
            <span class="badge b-ok">${esc(it.status)}</span>
          </div>`,
          )
          .join('')}
        <div class="grid-2" style="margin-top:10px">
          <button class="btn btn-sec btn-sm" onclick="copyText(State.envGroups[${gi}].waText,'Guía copiada')">📋 Copiar</button>
          <button class="btn btn-green btn-sm" onclick="shareViaSystemMenu(State.envGroups[${gi}].waText,'Guía · ${esc(g.clientCode)}')">📤 Compartir</button>
        </div>
      </div>`,
            )
            .join('');

    return `
      <div class="legend-banner"><div><b>Última carga (Envíos):</b> <span style="color:var(--muted)">${esc(State.meta.envMeta || '')}</span></div></div>
      <div class="split-2">
        <div class="card cyan">
          <div class="seg-tabs">
            <button class="seg-tab ${State.envPeriod === 'ALL' ? 'active' : ''}" onclick="State.envPeriod='ALL';renderTabContent()">TODO</button>
            <button class="seg-tab ${State.envPeriod === 'DAY' ? 'active' : ''}" onclick="State.envPeriod='DAY';renderTabContent()">POR DÍA</button>
            <button class="seg-tab ${State.envPeriod === 'MONTH' ? 'active' : ''}" onclick="State.envPeriod='MONTH';renderTabContent()">POR MES</button>
          </div>
          ${State.envPeriod === 'DAY' ? `<input class="inp" type="date" style="margin-bottom:8px" value="${esc(State.envDate)}" onchange="State.envDate=this.value"/>` : ''}
          ${State.envPeriod === 'MONTH' ? `<input class="inp" type="month" style="margin-bottom:8px" value="${esc(State.envMonth)}" onchange="State.envMonth=this.value"/>` : ''}
          <label class="field-lbl">Paquetería</label>
          <select class="sel" style="margin-bottom:8px" onchange="State.envCarrier=this.value">
            ${carriers.map((c) => `<option value="${esc(c)}" ${State.envCarrier === c ? 'selected' : ''}>${c === 'ALL' ? 'Todas' : esc(c)}</option>`).join('')}
          </select>
          <label class="field-lbl">Buscar cliente, guía o entrega</label>
          <input class="inp" placeholder="Ej. C000339, TLC01..." style="margin-bottom:10px" value="${esc(State.envSearch)}" oninput="State.envSearch=this.value" />
          <button class="btn btn-pri" style="width:100%" onclick="applyEnvFilter()">Aplicar Filtro</button>
        </div>
        <div>${resHtml}</div>
      </div>`;
  }
  function applyEnvFilter() {
    const cMap = new Map<string, string>(State.clients.map((c: any) => [c.code.toUpperCase(), c.name]));
    const q = norm(State.envSearch);
    const maxDate = State.shipments.reduce((m: string, s: any) => (s.shipDate > m ? s.shipDate : m), '');
    const cutoffDt = maxDate ? new Date(new Date(maxDate + 'T00:00:00').setMonth(new Date(maxDate + 'T00:00:00').getMonth() - 6)).toISOString().slice(0, 10) : '0000-00-00';
    const filtered = State.shipments.filter((r: any) => {
      if (!cMap.has(r.clientCode)) return false;
      if (r.shipDate && r.shipDate < cutoffDt) return false;
      if (State.envCarrier !== 'ALL' && r.carrier !== State.envCarrier) return false;
      if (State.envPeriod === 'DAY' && State.envDate && r.shipDate !== State.envDate) return false;
      if (State.envPeriod === 'MONTH' && State.envMonth && !r.shipDate.startsWith(State.envMonth)) return false;
      if (q && !norm(`${r.carrier} ${r.guide} ${r.tracking} ${r.clientCode} ${cMap.get(r.clientCode)} ${r.reference} ${r.recipient}`).includes(q)) return false;
      return true;
    });
    const map = new Map<string, any[]>();
    filtered.forEach((r: any) => {
      const k = `${r.clientCode}__${r.shipDate || 'SIN'}`;
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(r);
    });
    State.envGroups = Array.from(map.values())
      .map((list) => {
        const f = list[0];
        const totalBoxes = list.reduce((s, x) => s + (parseInt(String(x.boxes).replace(/\D/g, ''), 10) || 0), 0);
        const carriers = Array.from(new Set(list.map((x) => x.carrier)));
        const recipients = Array.from(new Set(list.map((x) => x.recipient).filter(Boolean)));
        const waText = [
          `*${list.length > 1 ? 'Guías de envío Refacciones MD' : 'Guía de envío Refacciones MD'}*`,
          `Cliente: *${f.clientCode} - ${cMap.get(f.clientCode) || f.clientName}*`,
          ...(recipients.length ? [`Destinatario: *${recipients.join(' / ')}*`] : []),
          `Fecha: *${f.shipDate}*${totalBoxes ? ` · Total: *${totalBoxes} caja(s)*` : ''}`,
          '',
          ...list.map((it, i) => `${list.length > 1 ? `${i + 1}. ` : '• '}*${it.carrier}* | Guía: *${it.guide}*${it.reference ? ` | ${it.reference}` : ''}`),
        ].join('\n');
        return {clientCode: f.clientCode, clientName: cMap.get(f.clientCode) || f.clientName, date: f.shipDate || 'Sin fecha', items: list, carriers, recipients, totalBoxes, waText};
      })
      .sort((a, b) => b.date.localeCompare(a.date) || a.clientCode.localeCompare(b.clientCode))
      .slice(0, 60);
    State.envApplied = true;
    renderTabContent();
  }

  /* ============================================================================
     4. VENTAS & DESGLOSE BGP / BGO
  ============================================================================ */
  function renderVentas() {
    const pLbl = State.meta.venPeriodLabel || 'Muestra / Base';
    const top = `
      <div class="legend-banner"><div><b>Avance Diario:</b> <span style="color:var(--muted)">${esc(State.meta.venMeta || '')}</span></div><span class="badge b-info">${esc(pLbl)}</span></div>
      <div class="seg-tabs">
        <button class="seg-tab ${State.venSub === 'MAIN' ? 'active' : ''}" onclick="State.venSub='MAIN';renderTabContent()">Avance y Reportes</button>
        <button class="seg-tab ${State.venSub === 'DESGLOSE' ? 'active' : ''}" onclick="State.venSub='DESGLOSE';renderTabContent()">Desglose BGP / BGO</button>
      </div>`;

    if (State.venSub === 'MAIN') {
      const groups = computeVentasGroups();
      const totObj = groups.reduce((s, g) => s + g.oTot, 0);
      const totFac = groups.reduce((s, g) => s + g.rTot, 0);
      const pct = pctInt(totFac, totObj);
      const amtOpts = [
        ['ALL', 'Todos'],
        ['ZERO', 'Sin compra ($0)'],
        ['LT_5K', 'Menores a $5,000'],
        ['LT_10K', 'Menores a $10,000'],
        ['GT_50K', 'Superiores a $50,000'],
        ['CUSTOM', 'Monto personalizado'],
      ];
      return (
        top +
        `
        <div class="card">
          <input class="inp" placeholder="Buscar cliente o sucursal..." style="margin-bottom:8px" value="${esc(State.venQ)}" oninput="State.venQ=this.value;renderTabContent()" />
          <div class="grid-2" style="margin-bottom:8px">
            <select class="sel" onchange="State.venAmt=this.value;renderTabContent()">${amtOpts.map(([k, l]) => `<option value="${k}" ${State.venAmt === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
            <button class="btn btn-pri btn-sm" onclick="exportVentasXlsx()">⬇️ Exportar Excel</button>
          </div>
          ${
            State.venAmt === 'CUSTOM'
              ? `<div class="grid-2">
            <select class="sel" onchange="State.venOp=this.value;renderTabContent()">
              ${[
                ['LT', 'Menor (<)'],
                ['LTE', 'Menor/igual (≤)'],
                ['GT', 'Mayor (>)'],
                ['GTE', 'Mayor/igual (≥)'],
              ]
                .map(([k, l]) => `<option value="${k}" ${State.venOp === k ? 'selected' : ''}>${l}</option>`)
                .join('')}
            </select>
            <input class="inp" type="number" placeholder="Monto $" value="${esc(State.venCustomVal)}" oninput="State.venCustomVal=this.value;renderTabContent()" />
          </div>`
              : ''
          }
        </div>
        <div class="kpi-row">
          <div class="kpi-box"><div class="kpi-val">${money(totFac)}</div><div class="kpi-lbl">Facturado (${groups.length})</div></div>
          <div class="kpi-box" style="border-top-color:var(--cyan)"><div class="kpi-val">${money(totObj)}</div><div class="kpi-lbl">Objetivo</div></div>
          <div class="kpi-box" style="border-top-color:var(--green)"><div class="kpi-val" style="color:var(--green-text)">${pct}%</div><div class="kpi-lbl">Avance</div></div>
        </div>
        ${
          groups
            .map((g, gi) => {
              const gp = pctInt(g.rTot, g.oTot);
              const falta = Math.max(0, g.oTot - g.rTot);
              const exp = State.venExpanded.has(g.clientCode);
              const col = gp >= 80 ? 'var(--green)' : gp >= 40 ? 'var(--cyan)' : 'var(--amber)';
              const wa = `*Avance de Ventas · Refacciones MD (${pLbl})*\nCliente: *${g.clientCode} - ${g.clientName}*\nFacturado: *${money(g.rTot)}* / Obj: ${money(g.oTot)} (*${gp}%*)\nRef: ${money(g.rRef)} | Mant: ${money(g.rMan)} | Desg: ${money(g.rDes)} | Lub: ${money(g.rLub)}`;
              (window as any)['_venWa_' + gi] = wa;
              return `<div class="card ${gp >= 80 ? 'green' : gp >= 40 ? 'cyan' : 'amber'}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
              <div><span class="mono" style="font-weight:800;color:var(--primary)">${esc(g.clientCode)}</span> <span class="badge b-neutral">${g.branches.length} suc.</span><div style="font-weight:700">${esc(g.clientName)}</div></div>
              <div style="text-align:right"><div class="head-font" style="font-weight:800;font-size:19px;color:var(--primary)">${gp}%</div><div style="font-size:11.5px;color:var(--muted)">Falta: ${money(falta)}</div></div>
            </div>
            <div class="progress-track" style="margin:6px 0"><div class="progress-fill" style="width:${Math.min(100, gp)}%;background:${col}"></div></div>
            <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px"><span>Facturado: <b>${money(g.rTot)}</b></span><span>Objetivo: <b>${money(g.oTot)}</b></span></div>
            <div class="grid-2">
              <button class="btn btn-sec btn-sm" onclick="toggleVenExp('${esc(g.clientCode)}')">${exp ? 'Ocultar' : 'Ver'} Sucursales</button>
              <button class="btn btn-green btn-sm" onclick="shareViaSystemMenu(window['_venWa_${gi}'],'Ventas · ${esc(g.clientCode)}')">📤 Compartir</button>
            </div>
            ${
              exp && g.branches.length
                ? `<div style="margin-top:8px">${g.branches
                    .map(
                      (b: any) => `<div class="subcard">
              <div style="display:flex;justify-content:space-between"><b>${esc(b.branch)}</b><b>${money(b.rTot)} / ${money(b.oTot)} (${pctInt(b.rTot, b.oTot)}%)</b></div>
              <div style="font-size:11.5px;color:var(--muted)">Ref: ${money(b.rRef)} · Mant: ${money(b.rMan)} · Desg: ${money(b.rDes)} · Lub: ${money(b.rLub)}</div>
            </div>`,
                    )
                    .join('')}</div>`
                : ''
            }
          </div>`;
            })
            .join('') || `<div class="empty-box">Sin clientes que coincidan con este filtro.</div>`
        }`
      );
    }

    const dg = computeDesgloseGroups();
    const states = ['ALL', ...Array.from(new Set<string>(State.desglose.map((d: any) => d.state || 'SIN ESTADO'))).sort()];
    const sumT = dg.reduce((s, g) => s + g.total, 0);
    const sum2 = dg.reduce((s, g) => s + g.bgp2w, 0);
    const sum3 = dg.reduce((s, g) => s + g.bgp3w, 0);
    const sumA = dg.reduce((s, g) => s + g.advance, 0);
    const sumB = dg.reduce((s, g) => s + g.bgo, 0);
    return (
      top +
      `
      <div class="card purple">
        <div class="sec-head"><h3 class="sec-title">Desglose BGP / BGO</h3><span class="badge b-purple">${dg.length} clientes</span></div>
        <div class="grid-2" style="margin-bottom:8px">
          <select class="sel" onchange="State.dgCli=this.value;renderTabContent()">${clientOptionsHtml(State.dgCli, 'Todos mis clientes', 'ALL')}</select>
          <select class="sel" onchange="State.dgState=this.value;renderTabContent()">${states.map((s) => `<option value="${esc(s)}" ${State.dgState === s ? 'selected' : ''}>${s === 'ALL' ? 'Todos los estados' : esc(s)}</option>`).join('')}</select>
        </div>
        <div class="grid-2" style="margin-bottom:8px">
          <select class="sel" onchange="State.dgCat=this.value;renderTabContent()">
            ${[
              ['ALL', 'Todas'],
              ['BGP2W', 'BGP 2W'],
              ['BGP3W', 'BGP 3W'],
              ['ADVANCE', 'ADVANCE'],
              ['BGO', 'BGO'],
            ]
              .map(([k, l]) => `<option value="${k}" ${State.dgCat === k ? 'selected' : ''}>${l}</option>`)
              .join('')}
          </select>
          <button class="btn btn-sec btn-sm" onclick="State.dgDesc=!State.dgDesc;renderTabContent()">Orden: ${State.dgDesc ? 'Mayor ↓' : 'Menor ↑'}</button>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;margin-bottom:8px">
          <input type="checkbox" ${State.dgExpand ? 'checked' : ''} onchange="State.dgExpand=this.checked;renderTabContent()"/> Desglosar por sucursal en cada cliente
        </label>
        <button class="btn btn-pri btn-sm" style="width:100%" onclick="exportDesgloseXlsx()">⬇️ Exportar Desglose .xlsx</button>
      </div>
      <div class="kpi-row">
        <div class="kpi-box"><div class="kpi-val">${money(sum2)}</div><div class="kpi-lbl">BGP 2W</div></div>
        <div class="kpi-box" style="border-top-color:var(--cyan)"><div class="kpi-val">${money(sum3 + sumA)}</div><div class="kpi-lbl">3W + ADV</div></div>
        <div class="kpi-box" style="border-top-color:var(--purple)"><div class="kpi-val" style="color:var(--purple-text)">${money(sumB)}</div><div class="kpi-lbl">BGO (${money(sumT)})</div></div>
      </div>
      ${dg
        .map(
          (g) => `<div class="card purple">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
          <div><b class="mono" style="color:var(--primary)">${esc(g.clientCode)}</b> <span class="badge b-neutral">${esc(g.state)}</span><div style="font-weight:700">${esc(g.clientName)}</div></div>
          <div class="head-font" style="font-weight:800;font-size:19px">${money(g.total)}</div>
        </div>
        <div style="font-size:12px;color:var(--muted);margin-top:4px">2W: ${money(g.bgp2w)} · 3W: ${money(g.bgp3w)} · ADV: ${money(g.advance)} · BGO: ${money(g.bgo)}</div>
        ${State.dgExpand && g.branches.length > 1 ? `<div style="margin-top:6px">${g.branches.map((b: any) => `<div class="subcard"><b>${esc(b.branch)}</b><div style="font-size:11.5px;color:var(--muted)">2W: ${money(b.bgp2w)} · 3W: ${money(b.bgp3w)} · ADV: ${money(b.advance)} · BGO: ${money(b.bgo)}</div></div>`).join('')}</div>` : ''}
      </div>`,
        )
        .join('')}`
    );
  }

  function computeVentasGroups() {
    const cMap = new Map<string, any>(State.clients.map((c: any) => [c.code.toUpperCase(), c]));
    const byCli = new Map<string, any[]>();
    State.sales.forEach((r: any) => {
      if (cMap.has(r.clientCode)) {
        if (!byCli.has(r.clientCode)) byCli.set(r.clientCode, []);
        byCli.get(r.clientCode)!.push(r);
      }
    });
    const all = Array.from(byCli.entries()).map(([code, rows]) => ({
      clientCode: code,
      clientName: cMap.get(code)?.name || rows[0].clientName,
      oTot: rows.reduce((s, x) => s + x.oTot, 0),
      rTot: rows.reduce((s, x) => s + x.rTot, 0),
      rRef: rows.reduce((s, x) => s + x.rRef, 0),
      rMan: rows.reduce((s, x) => s + x.rMan, 0),
      rDes: rows.reduce((s, x) => s + x.rDes, 0),
      rLub: rows.reduce((s, x) => s + x.rLub, 0),
      branches: rows,
    }));
    if (['ZERO', 'LT_5K', 'LT_10K', 'CUSTOM'].includes(State.venAmt)) {
      State.clients.forEach((c: any) => {
        if (!byCli.has(c.code)) all.push({clientCode: c.code, clientName: c.name, oTot: 0, rTot: 0, rRef: 0, rMan: 0, rDes: 0, rLub: 0, branches: []});
      });
    }
    const q = norm(State.venQ);
    const cv = numVal(State.venCustomVal);
    return all
      .filter((g) => {
        if (q && !norm(`${g.clientCode} ${g.clientName} ${g.branches.map((b: any) => b.branch).join(' ')}`).includes(q)) return false;
        switch (State.venAmt) {
          case 'ZERO':
            return g.rTot <= 0.001;
          case 'LT_5K':
            return g.rTot < 5000;
          case 'LT_10K':
            return g.rTot < 10000;
          case 'GT_50K':
            return g.rTot > 50000;
          case 'CUSTOM':
            return State.venOp === 'LT' ? g.rTot < cv : State.venOp === 'LTE' ? g.rTot <= cv : State.venOp === 'GT' ? g.rTot > cv : g.rTot >= cv;
          default:
            return true;
        }
      })
      .sort((a, b) => b.rTot - a.rTot);
  }
  function toggleVenExp(code: string) {
    if (State.venExpanded.has(code)) State.venExpanded.delete(code);
    else State.venExpanded.add(code);
    renderTabContent();
  }
  function exportVentasXlsx() {
    if (typeof XLSX === 'undefined') return toast('SheetJS no disponible');
    const g = computeVentasGroups();
    const wb = XLSX.utils.book_new();
    const res = [
      ['Código', 'Cliente', 'Sucursales', 'Facturado', 'Objetivo', 'Avance %', 'Refacciones', 'Mantenimiento', 'Desgaste', 'Lubricante'],
      ...g.map((x) => [x.clientCode, x.clientName, x.branches.length, x.rTot, x.oTot, pctInt(x.rTot, x.oTot) + '%', x.rRef, x.rMan, x.rDes, x.rLub]),
    ];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(res), 'Resumen_Clientes');
    XLSX.writeFile(wb, `Avance_Ventas_RefaccionesMD_${todayISO()}.xlsx`);
  }
  function computeDesgloseGroups() {
    const map = new Map<string, any[]>();
    State.desglose.forEach((r: any) => {
      if (State.dgCli !== 'ALL' && r.clientCode !== State.dgCli) return;
      if (State.dgState !== 'ALL' && (r.state || 'SIN ESTADO') !== State.dgState) return;
      if (!map.has(r.clientCode)) map.set(r.clientCode, []);
      map.get(r.clientCode)!.push(r);
    });
    return Array.from(map.entries())
      .map(([code, rows]) => {
        const bgp2w = rows.reduce((s, x) => s + x.bgp2w, 0);
        const bgp3w = rows.reduce((s, x) => s + x.bgp3w, 0);
        const advance = rows.reduce((s, x) => s + x.advance, 0);
        const bgo = rows.reduce((s, x) => s + x.bgo, 0);
        const total = bgp2w + bgp3w + advance + bgo;
        return {clientCode: code, clientName: rows[0].clientName, state: rows[0].state || 'SIN ESTADO', bgp2w, bgp3w, advance, bgo, total, branches: rows};
      })
      .filter((g) => State.dgCat === 'ALL' || (State.dgCat === 'BGP2W' ? g.bgp2w : State.dgCat === 'BGP3W' ? g.bgp3w : State.dgCat === 'ADVANCE' ? g.advance : g.bgo) > 0.001)
      .sort((a, b) => (State.dgDesc ? b.total - a.total : a.total - b.total));
  }
  function exportDesgloseXlsx() {
    if (typeof XLSX === 'undefined') return toast('SheetJS no disponible');
    const wb = XLSX.utils.book_new();
    const rows = [['Código', 'Cliente', 'Estado', 'BGP 2W', 'BGP 3W', 'ADVANCE', 'BGO', 'Total'], ...computeDesgloseGroups().map((g) => [g.clientCode, g.clientName, g.state, g.bgp2w, g.bgp3w, g.advance, g.bgo, g.total])];
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(rows), 'Desglose_BGP_BGO');
    XLSX.writeFile(wb, `Desglose_BGP_BGO_RefaccionesMD_${todayISO()}.xlsx`);
  }

  /* ============================================================================
     5. CLIENTES (ANÁLISIS VINCULADO A VENTAS)
  ============================================================================ */
  function renderClientes() {
    const sMap = new Map<string, any[]>();
    State.sales.forEach((s: any) => {
      if (!sMap.has(s.clientCode)) sMap.set(s.clientCode, []);
      sMap.get(s.clientCode)!.push(s);
    });
    const metrics = State.clients.map((c: any) => {
      const rows = sMap.get(c.code) || [];
      const facturado = rows.length ? rows.reduce((s, x) => s + x.rTot, 0) : c.monthlyAvg || 0;
      const objetivo = rows.length ? rows.reduce((s, x) => s + x.oTot, 0) : 0;
      return {client: c, facturado, objetivo, falta: Math.max(0, objetivo - facturado), pct: pctInt(facturado, objetivo), branches: rows.length, hasSales: rows.length > 0};
    });
    const totalPort = metrics.reduce((s: number, m: any) => s + m.facturado, 0);
    const types = ['ALL', ...Array.from(new Set<string>(metrics.map((m: any) => m.client.clientType || 'SIN CLASIFICAR'))).sort()];
    const states = ['ALL', ...Array.from(new Set<string>(metrics.map((m: any) => m.client.state || 'SIN ESTADO'))).sort()];
    let disp: any[] = [];
    if (State.cliMode === 'TOP') disp = metrics.filter((m: any) => m.facturado > 50000).sort((a: any, b: any) => b.facturado - a.facturado);
    else if (State.cliMode === 'TYPE') disp = metrics.filter((m: any) => State.cliType === 'ALL' || (m.client.clientType || 'SIN CLASIFICAR') === State.cliType).sort((a: any, b: any) => b.facturado - a.facturado);
    else if (State.cliMode === 'GEO') disp = metrics.filter((m: any) => State.cliState === 'ALL' || (m.client.state || 'SIN ESTADO') === State.cliState).sort((a: any, b: any) => b.facturado - a.facturado);
    else if (State.cliMode === 'LEVELS')
      disp = metrics
        .filter((m: any) => (State.cliLevel === 'ALL' ? true : State.cliLevel === 'LT5' ? m.facturado < 5000 : State.cliLevel === 'MID' ? m.facturado >= 5000 && m.facturado <= 50000 : m.facturado > 50000))
        .sort((a: any, b: any) => b.facturado - a.facturado);

    const fFact = disp.reduce((s, m) => s + m.facturado, 0);
    const sha = disp.slice(0, 40).map((m, i) => `${i + 1}. *${m.client.code} - ${m.client.name}* · ${money(m.facturado)}`).join('\n');
    (window as any)._cliShare = `*Análisis de Cartera · Refacciones MD*\nClientes: ${disp.length} · Total: ${money(fFact)}\n\n` + sha;

    return `
      <div class="card">
        <div class="sec-head"><h3 class="sec-title">Análisis de Cartera de Clientes</h3><span class="badge b-ok">${State.clients.length} clientes</span></div>
        <div class="chip-scroll">
          ${[
            ['TOP', 'Cliente Top'],
            ['TYPE', 'Por Tipo'],
            ['GEO', 'Por Estado'],
            ['LEVELS', 'Niveles Compra'],
          ]
            .map(([k, l]) => `<button class="chip ${State.cliMode === k ? 'active' : ''}" onclick="State.cliMode=State.cliMode==='${k}'?'NONE':'${k}';renderTabContent()">${l}</button>`)
            .join('')}
        </div>
        ${State.cliMode === 'TYPE' ? `<div class="chip-scroll">${types.map((t) => `<button class="chip ${State.cliType === t ? 'active' : ''}" onclick="State.cliType='${esc(t)}';renderTabContent()">${t === 'ALL' ? 'Todos' : esc(t)}</button>`).join('')}</div>` : ''}
        ${State.cliMode === 'GEO' ? `<div class="chip-scroll">${states.map((s) => `<button class="chip ${State.cliState === s ? 'active' : ''}" onclick="State.cliState='${esc(s)}';renderTabContent()">${s === 'ALL' ? 'Todos' : esc(s)}</button>`).join('')}</div>` : ''}
        ${
          State.cliMode === 'LEVELS'
            ? `<div class="chip-scroll">${[
                ['ALL', 'Todos'],
                ['LT5', '< $5,000'],
                ['MID', '$5k - $50k'],
                ['GT50', '> $50,000'],
              ]
                .map(([k, l]) => `<button class="chip ${State.cliLevel === k ? 'active' : ''}" onclick="State.cliLevel='${k}';renderTabContent()">${l}</button>`)
                .join('')}</div>`
            : ''
        }
      </div>
      ${
        State.cliMode === 'NONE'
          ? `<div class="empty-box">Selecciona un filtro de análisis arriba para consultar tu cartera vinculada con Ventas.</div>`
          : `
        <div class="kpi-row">
          <div class="kpi-box"><div class="kpi-val">${disp.length}</div><div class="kpi-lbl">Clientes</div></div>
          <div class="kpi-box" style="border-top-color:var(--green)"><div class="kpi-val" style="color:var(--green-text)">${money(fFact)}</div><div class="kpi-lbl">Facturado</div></div>
          <div class="kpi-box" style="border-top-color:var(--cyan)"><div class="kpi-val" style="color:var(--primary)">${pctInt(fFact, totalPort)}%</div><div class="kpi-lbl">Participación</div></div>
        </div>
        <button class="btn btn-green btn-sm" style="width:100%;margin-bottom:10px" onclick="shareViaSystemMenu(window._cliShare,'Análisis de Cartera')">📤 Compartir Análisis</button>
        ${disp
          .map(
            (m, i) => `<div class="card ${m.facturado > 50000 ? 'green' : m.facturado >= 5000 ? 'cyan' : 'amber'}">
          <div style="display:flex;justify-content:space-between;gap:8px">
            <div><b class="mono" style="color:var(--primary)">#${i + 1} · ${esc(m.client.code)}</b> <span class="badge b-info">${pctInt(m.facturado, totalPort)}% cartera</span><div style="font-weight:700;margin-top:3px">${esc(m.client.name)}</div><div style="font-size:12px;color:var(--muted)">${esc(m.client.clientType)} · ${esc(m.client.state)} (${esc(m.client.municipality)})</div></div>
            <div style="text-align:right"><div style="font-size:10px;font-weight:700;color:var(--muted)">${m.hasSales ? 'FACTURADO' : 'PROM. BASE'}</div><div class="head-font" style="font-weight:800;font-size:18px;color:var(--primary)">${money(m.facturado)}</div></div>
          </div>
        </div>`,
          )
          .join('')}`
      }`;
  }

  /* ============================================================================
     6. CARGAS (Cartera Asignada, Excel Upload, Depurar con PIN, Columnas Extra)
  ============================================================================ */
  function renderCargas() {
    const bulk = [...State.clients].sort((a, b) => a.code.localeCompare(b.code)).map((c) => `${c.code} ${c.name}`).join('\n');
    return `<div class="split-50">
      <div class="card green">
        <div class="sec-head"><h3 class="sec-title">Cartera Asignada (Filtro Único)</h3><span class="badge b-ok">${State.clients.length} clientes</span></div>
        <div style="font-size:12px;color:var(--muted);margin-bottom:10px">Última actualización: ${esc(State.meta.cliUpdated || 'Precargada')} · Último agregado: ${esc(State.meta.cliLastAdded || '—')}</div>
        <div class="grid-2" style="margin-bottom:8px">
          <input id="qCliCode" class="inp" placeholder="Código (Ej. C001170)" />
          <input id="qCliName" class="inp" placeholder="Nombre completo" />
        </div>
        <button class="btn btn-pri btn-sm" style="width:100%;margin-bottom:10px" onclick="appendQuickClient()">+ Anexar Cliente</button>
        <label class="field-lbl">Listado completo (se ordena ascendente al guardar)</label>
        <textarea id="bulkCliArea" class="txa mono" style="min-height:130px;margin-bottom:8px">${esc(bulk)}</textarea>
        <div class="grid-2">
          <button class="btn btn-pri btn-sm" onclick="saveBulkClients()">💾 Guardar y Ordenar</button>
          <button class="btn btn-sec btn-sm" onclick="restoreDefault63Clients()">↺ Restaurar 63</button>
        </div>
      </div>

      <div>
        <div class="card">
          <div class="sec-head">
            <h3 class="sec-title">Centro de Carga de Reportes</h3>
            <button class="btn btn-danger btn-sm" onclick="openPurgePinModal()">🔒 Depurar</button>
          </div>
          <p style="font-size:12px;color:var(--muted);margin:0 0 10px 0">Procesamiento 100% local en tu navegador con SheetJS.</p>
          ${[
            ['1. Catálogo de Existencias (.xlsx)', 'ex', State.meta.exHub],
            ['2. Reporte Por Cobrar (.xlsx)', 'cob', State.meta.cobHub],
            ['3. Reporte de Envíos (.xlsx)', 'env', State.meta.envHub],
            ['4. Avance Diario (.xlsx)', 'ven', State.meta.venHub],
          ]
            .map(
              ([title, key, st]) => `<div class="subcard" style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <div style="min-width:0"><div style="font-weight:700;font-size:13.5px">${title}</div><div style="font-size:11.5px;color:var(--muted);overflow:hidden;text-overflow:ellipsis">${esc(st || 'Sin carga')}</div></div>
            <label class="btn btn-pri btn-sm" style="flex-shrink:0;cursor:pointer">📂 Subir<input type="file" accept=".xlsx,.xls,.csv" class="hidden" onchange="handleExcelUpload('${key}',this.files[0]);this.value=''"/></label>
          </div>`,
            )
            .join('')}
        </div>

        <div class="card purple">
          <div class="sec-head"><h3 class="sec-title">Columnas Extra Personalizadas</h3><span class="badge b-purple">Excel .xlsx</span></div>
          <label class="field-lbl">Cobranza</label><input id="extCob" class="inp" value="${esc(State.meta.extraCob || 'Sucursal')}" style="margin-bottom:8px"/>
          <label class="field-lbl">Envíos</label><input id="extEnv" class="inp" value="${esc(State.meta.extraEnv || 'Sucursal')}" style="margin-bottom:8px"/>
          <label class="field-lbl">Ventas</label><input id="extVen" class="inp" value="${esc(State.meta.extraVen || 'Sucursal')}" style="margin-bottom:10px"/>
          <button class="btn btn-purple btn-sm" style="width:100%" onclick="saveExtraCols()">💾 Guardar Columnas Extra</button>
        </div>
      </div>
    </div>`;
  }

  function appendQuickClient() {
    const code = normalizeClientCode((document.getElementById('qCliCode') as HTMLInputElement).value);
    const name = (document.getElementById('qCliName') as HTMLInputElement).value.trim().toUpperCase();
    if (!code) return toast('Ingresa un código o número de cliente');
    if (State.clients.some((c: any) => c.code === code)) return toast(`El cliente ${code} ya existe`);
    State.clients.push({code, name: name || `CLIENTE ${code}`, clientType: 'REFACCIONARIA', state: 'SIN ESTADO', municipality: 'SIN MUNICIPIO', monthlyAvg: 0});
    State.clients.sort((a: any, b: any) => a.code.localeCompare(b.code));
    State.meta.cliLastAdded = `${code} ${name || ''}`;
    State.meta.cliUpdated = `${nowStamp()} (${State.clients.length} clientes)`;
    saveKey(LS_KEYS.CLIENTS, State.clients);
    saveKey(LS_KEYS.META, State.meta);
    updateTopBar();
    renderTabContent();
    toast(`Cliente agregado: ${code}`);
  }
  function saveBulkClients() {
    const raw = (document.getElementById('bulkCliArea') as HTMLTextAreaElement).value;
    const defMap = new Map(DEFAULT_CLIENTS.map((c) => [c.code, c]));
    const map = new Map<string, any>();
    raw.split(/\r?\n/).forEach((l) => {
      const t = l.trim();
      if (!t) return;
      const m = t.match(/^([A-Za-z0-9]+)\s*(.*)$/);
      if (!m) return;
      const code = normalizeClientCode(m[1]);
      const prev: any = defMap.get(code) || {};
      map.set(code, {
        code,
        name: (m[2].trim() || prev.name || `CLIENTE ${code}`).toUpperCase(),
        clientType: prev.clientType || 'REFACCIONARIA',
        state: prev.state || 'SIN ESTADO',
        municipality: prev.municipality || 'SIN MUNICIPIO',
        monthlyAvg: prev.monthlyAvg || 0,
      });
    });
    State.clients = Array.from(map.values()).sort((a, b) => a.code.localeCompare(b.code));
    State.meta.cliUpdated = `${nowStamp()} (${State.clients.length} clientes)`;
    saveKey(LS_KEYS.CLIENTS, State.clients);
    saveKey(LS_KEYS.META, State.meta);
    updateTopBar();
    renderTabContent();
    toast(`Cartera guardada: ${State.clients.length} clientes`);
  }
  function restoreDefault63Clients() {
    State.clients = [...DEFAULT_CLIENTS];
    State.meta.cliUpdated = 'Precargada (63 clientes)';
    saveKey(LS_KEYS.CLIENTS, State.clients);
    saveKey(LS_KEYS.META, State.meta);
    updateTopBar();
    renderTabContent();
    toast('Cartera restaurada a los 63 clientes base');
  }
  function saveExtraCols() {
    State.meta.extraCob = (document.getElementById('extCob') as HTMLInputElement).value.trim() || 'Sucursal';
    State.meta.extraEnv = (document.getElementById('extEnv') as HTMLInputElement).value.trim() || 'Sucursal';
    State.meta.extraVen = (document.getElementById('extVen') as HTMLInputElement).value.trim() || 'Sucursal';
    saveKey(LS_KEYS.META, State.meta);
    toast('Columnas extra guardadas');
  }

  // ---------- Depurar Protegido con PIN ----------
  function openPurgePinModal() {
    openModal(`
      <div class="sec-head"><h3 class="sec-title">🔒 Autorizar depuración con PIN</h3><button class="btn btn-sec btn-sm" onclick="closeModal()">✕</button></div>
      <p style="font-size:12.5px;color:var(--muted);margin:0 0 10px 0">
        Esta acción limpiará toda la información cargada de Existencias, Cobranza, Envíos y Ventas. Tu cartera de clientes permanecerá intacta.
      </p>
      <label class="field-lbl">PIN de usuario o Administrador</label>
      <input id="purgePinInput" class="inp" type="password" inputmode="numeric" maxlength="8" placeholder="••••" style="margin-bottom:8px" onkeydown="if(event.key==='Enter') verifyPinAndPurge()" />
      <div id="purgePinErr" style="font-size:12px;color:var(--red-text);font-weight:700;margin-bottom:10px"></div>
      <div class="grid-2">
        <button class="btn btn-sec" onclick="closeModal()">Cancelar</button>
        <button class="btn btn-danger" onclick="verifyPinAndPurge()">Depurar</button>
      </div>`);
    setTimeout(() => document.getElementById('purgePinInput')?.focus(), 80);
  }
  async function verifyPinAndPurge() {
    const pin = ((document.getElementById('purgePinInput') as HTMLInputElement)?.value || '').trim();
    const errEl = document.getElementById('purgePinErr');
    if (!pin) {
      if (errEl) errEl.textContent = 'Ingresa tu PIN para autorizar la depuración';
      return;
    }
    const ok = pin === ADMIN_MASTER_PIN || (State.auth.pinHash && (await verifyPinSecure(pin, State.auth.pinHash)));
    if (!ok) {
      if (errEl) errEl.textContent = 'PIN incorrecto. No se depuraron los datos.';
      return;
    }
    State.inventory = [];
    State.receivables = [];
    State.shipments = [];
    State.sales = [];
    State.desglose = [];
    State.batchRes = null;
    State.cobRes = null;
    State.cobExtraSheets = [];
    State.mailRes = null;
    State.envApplied = false;
    State.envGroups = [];
    State.pubCart.clear();
    State.meta.exMeta = 'Sin catálogo cargado';
    State.meta.exActStamp = '';
    State.meta.exHub = 'Depurado (0 códigos)';
    State.meta.cobMeta = 'Sin datos de cobranza';
    State.meta.cobHub = 'Depurado (0 documentos)';
    State.meta.envMeta = 'Sin datos de envíos';
    State.meta.envHub = 'Depurado (0 guías)';
    State.meta.venMeta = 'Sin datos de ventas';
    State.meta.venHub = 'Depurado (0 sucursales)';
    State.meta.venPeriodLabel = 'Sin carga';
    [LS_KEYS.INVENTORY, LS_KEYS.RECEIVABLES, LS_KEYS.SHIPMENTS, LS_KEYS.SALES, LS_KEYS.DESGLOSE].forEach((k) => saveKey(k, []));
    saveKey(LS_KEYS.META, State.meta);
    closeModal();
    renderTabContent();
    toast('Toda la información cargada fue depurada');
  }

  // ---------- Procesamiento de Excel / CSV con SheetJS ----------
  async function handleExcelUpload(target: string, file: File | undefined) {
    if (!file) return;
    if (typeof XLSX === 'undefined') return toast('No se pudo cargar SheetJS (verifica conexión al abrir la PWA)');
    try {
      const buf = await file.arrayBuffer();
      const wb = XLSX.read(buf, {type: 'array'});
      const cMap = new Map<string, string>(State.clients.map((c: any) => [c.code.toUpperCase(), c.name]));
      const stamp = nowStamp();

      if (target === 'ex') {
        const ws = wb.Sheets[wb.SheetNames[0]];
        const objs = XLSX.utils.sheet_to_json(ws, {defval: ''});
        const rows = objs
          .map((r: any) => {
            const code = String(r['Número de artículo'] || r['Numero de articulo'] || r['Codigo'] || r['CODIGO'] || Object.values(r)[0] || '').trim().toUpperCase();
            const description = String(r['Descripción del artículo'] || r['Descripcion del articulo'] || r['Descripcion'] || Object.values(r)[1] || '').trim();
            const available = Math.trunc(numVal(r['Disponible'] ?? Object.values(r)[2]));
            const listPrice = numVal(r['Precio de lista'] ?? Object.values(r)[3]);
            return code && code !== 'NÚMERO DE ARTÍCULO' ? {code, description, available, listPrice} : null;
          })
          .filter(Boolean);
        State.inventory = rows;
        State.meta.exMeta = `${file.name} · ${rows.length} cód. · Act. ${stamp}`;
        State.meta.exActStamp = stamp;
        State.meta.exHub = `Cargado · ${file.name} (${rows.length} cód.)`;
        saveKey(LS_KEYS.INVENTORY, rows);
        saveKey(LS_KEYS.META, State.meta);
        toast(`Existencias actualizadas: ${rows.length} artículos`);
      } else if (target === 'cob') {
        const sName = wb.SheetNames.find((n: string) => norm(n).includes('partidas')) || wb.SheetNames.find((n: string) => norm(n).includes('documentos')) || wb.SheetNames[0];
        const objs = XLSX.utils.sheet_to_json(wb.Sheets[sName], {defval: ''});
        const extraCols = parseExtraList(State.meta.extraCob);
        const rows: any[] = [];
        for (const r of objs) {
          const doc = String(r['Nº documento'] || r['N° documento'] || r['No documento'] || r['Documento'] || '').trim();
          if (!doc || /^(subtotal|total general)/i.test(doc)) continue;
          const cli = String(r['Código de cliente'] || r['Codigo de cliente'] || '').trim().toUpperCase();
          if (!cli) continue;
          const fec = excelDateToISO(r['Fecha de documento'] || r['Fecha de contabilización'] || r['Fecha de contabilizacion']);
          rows.push({
            serie: String(r['Series de documentos'] || r['Serie'] || '').trim().toUpperCase(),
            docNumber: doc,
            clientCode: cli,
            clientName: String(r['Nombre del cliente'] || r['Nombre'] || '').trim(),
            amount: numVal(r['Importe']),
            docDate: fec,
            dueDate: formatDMY(r['Fecha de vencimiento'] || fec),
            reference: String(r['Número de referencia de deudor'] || r['Referencia'] || r['Deudor'] || '').trim(),
            docClass: String(r['Clase de documento'] || 'Entregas').trim(),
            advisor: cMap.has(cli) ? 'Alberto Macal' : String(r['ASESOR'] || r['Asesor'] || '').trim(),
            proforma: String(r['PROFORMA'] || r['Proforma'] || '').trim(),
            extraCols: extractExtraCols(r, extraCols),
          });
        }
        State.receivables = rows;
        State.meta.cobMeta = `${file.name} · ${rows.length} docs · Act. ${stamp}`;
        State.meta.cobHub = `Cargado · ${file.name} (${rows.length} docs)`;
        saveKey(LS_KEYS.RECEIVABLES, rows);
        saveKey(LS_KEYS.META, State.meta);
        toast(`Cobranza actualizada: ${rows.length} documentos`);
      } else if (target === 'env') {
        const rows: any[] = [];
        const extraCols = parseExtraList(State.meta.extraEnv);
        if (wb.Sheets['ESTRELLA']) {
          XLSX.utils.sheet_to_json(wb.Sheets['ESTRELLA'], {range: 1, defval: ''}).forEach((r: any) => {
            const cli = String(r['CODIGO DE CLIENTE '] || r['CODIGO DE CLIENTE'] || '').trim().toUpperCase();
            const guide = String(r['Guía'] || r['Guia'] || '').trim();
            if (cMap.has(cli) && guide) {
              rows.push({
                carrier: 'ESTRELLA',
                guide,
                tracking: guide,
                shipDate: excelDateToISO(r['F. Documentación'] || r['F. Documentacion']),
                clientCode: cli,
                clientName: cMap.get(cli),
                reference: `${r['Referencia 1'] || ''} ${r['Referencia 2'] || ''}`.trim(),
                status: String(r['Estatus'] || 'PENDIENTE'),
                boxes: String(r['Número de cajas'] || r['Cajas'] || '1'),
                recipient: String(r['Destinatario'] || '').trim(),
                extraCols: extractExtraCols(r, extraCols),
              });
            }
          });
        }
        if (wb.Sheets['ETAFETA']) {
          const m = XLSX.utils.sheet_to_json(wb.Sheets['ETAFETA'], {header: 1, defval: ''});
          for (let i = 1; i < m.length; i++) {
            const r = m[i];
            const col33 = String(r[33] || '').trim().toUpperCase();
            const col9 = String(r[9] || '').trim().toUpperCase();
            const is26 = /^C\d+/.test(col33);
            const cli = is26 ? col33 : col9;
            const guide = String(r[2] || '').trim();
            if (cMap.has(cli) && guide) {
              rows.push({
                carrier: 'ESTAFETA',
                guide,
                tracking: is26 ? String(r[3] || guide) : guide,
                shipDate: excelDateToISO(is26 ? r[31] : r[3]),
                clientCode: cli,
                clientName: cMap.get(cli),
                reference: is26 ? String(r[4] || '') : '',
                status: 'DOCUMENTADO',
                boxes: '1',
                recipient: String(is26 ? r[9] : r[4] || '').trim(),
                extraCols: {},
              });
            }
          }
        }
        if (wb.Sheets['PAQUETE EXPRESS']) {
          XLSX.utils.sheet_to_json(wb.Sheets['PAQUETE EXPRESS'], {defval: ''}).forEach((r: any) => {
            const cli = String(r['ID CLIENTE'] || '').trim().toUpperCase();
            const guide = String(r['Guía'] || r['Guia'] || '').trim();
            if (cMap.has(cli) && guide) {
              rows.push({
                carrier: 'PAQUETE EXPRESS',
                guide,
                tracking: String(r['Rastreo'] || guide),
                shipDate: excelDateToISO(r['Fecha emisión'] || r['Fecha emision']),
                clientCode: cli,
                clientName: cMap.get(cli),
                reference: String(r['Referencia'] || '').trim(),
                status: String(r['Entregada'] || 'EN RUTA'),
                boxes: String(r['Número de cajas'] || ''),
                recipient: String(r['Cliente destino'] || '').trim(),
                extraCols: extractExtraCols(r, extraCols),
              });
            }
          });
        }
        State.shipments = rows;
        State.envApplied = false;
        State.meta.envMeta = `${file.name} · ${rows.length} guías · Act. ${stamp}`;
        State.meta.envHub = `Cargado · ${file.name} (${rows.length} guías)`;
        saveKey(LS_KEYS.SHIPMENTS, rows);
        saveKey(LS_KEYS.META, State.meta);
        toast(`Cargadas ${rows.length} guías de envío`);
      } else if (target === 'ven') {
        const depName = wb.SheetNames.find((n: string) => norm(n).includes('dep')) || wb.SheetNames[0];
        const matrix = XLSX.utils.sheet_to_json(wb.Sheets[depName], {header: 1, defval: ''});
        let hIdx = matrix.findIndex((r: any[]) => r.some((c) => String(c).trim().toUpperCase() === 'CLIENT_#'));
        if (hIdx === -1) hIdx = Math.min(2, Math.max(0, matrix.length - 1));
        const hdr = matrix[hIdx] || [];
        let totIdx = hdr.findIndex((c: any) => String(c).trim().toUpperCase() === 'TOTAL FACT');
        if (totIdx === -1) totIdx = 23;
        const rows: any[] = [];
        for (let i = hIdx + 1; i < matrix.length; i++) {
          const r = matrix[i];
          const cli = String(r[0] || '').trim().toUpperCase();
          if (!cli || !cMap.has(cli)) continue;
          rows.push({
            clientCode: cli,
            clientName: cMap.get(cli) || String(r[1] || ''),
            branch: String(r[2] || 'PRINCIPAL').trim() || 'PRINCIPAL',
            oRef: numVal(r[9]),
            oMan: numVal(r[10]),
            oDes: numVal(r[11]),
            oLub: numVal(r[12]),
            oTot: numVal(r[13]),
            rRef: numVal(r[15]),
            rMan: numVal(r[17]),
            rDes: numVal(r[19]),
            rLub: numVal(r[21]),
            rTot: numVal(r[totIdx]),
            pIng: numVal(r[25]),
            pPrep: numVal(r[26]),
            pNoPag: numVal(r[27]),
            extraCols: {},
          });
        }
        State.sales = rows;
        State.desglose = buildDesgloseFallback(rows, State.clients);
        State.meta.venMeta = `${file.name} · ${rows.length} suc. · Act. ${stamp}`;
        State.meta.venHub = `Cargado · ${file.name} (${rows.length} sucursales)`;
        State.meta.venPeriodLabel = file.name.replace(/\.[^.]+$/, '').slice(0, 26);
        saveKey(LS_KEYS.SALES, rows);
        saveKey(LS_KEYS.DESGLOSE, State.desglose);
        saveKey(LS_KEYS.META, State.meta);
        toast(`Avance actualizado: ${rows.length} sucursales`);
      }
      renderTabContent();
    } catch (e: any) {
      toast('Error al leer archivo: ' + (e?.message || 'formato incompatible'));
    }
  }

  /* ============================================================================
     7. MODAL INFO DE APLICACIÓN, TEMA Y GENERADOR DE LLAVES (PIN 9937)
  ============================================================================ */
  function openAppInfoModal() {
    const nextMdus = `MDUS-${String(State.mdusSeq).padStart(3, '0')}`;
    openModal(`
      <div class="sec-head"><h3 class="sec-title">INFORMACIÓN DE LA APLICACIÓN</h3><button class="btn btn-sec btn-sm" onclick="closeModal()">✕</button></div>
      <div class="subcard">
        <div style="display:flex;justify-content:space-between"><span>Nombre</span><b>MD SUITE MCL V5.0</b></div><div class="divider"></div>
        <div style="display:flex;justify-content:space-between"><span>Marca</span><b>Refacciones MD</b></div><div class="divider"></div>
        <div style="display:flex;justify-content:space-between"><span>Usuario Activo</span><b class="mono">${esc(activeUserSignature())}</b></div><div class="divider"></div>
        <div style="display:flex;justify-content:space-between"><span>Seguridad</span><b style="color:var(--green-text)">100% Local · PBKDF2</b></div><div class="divider"></div>
        <div style="display:flex;justify-content:space-between"><span>Base Local</span><b>${State.clients.length} clientes · ${State.inventory.length} art.</b></div>
      </div>

      <div class="subcard">
        <div class="sec-head"><b class="head-font">APARIENCIA (MODO OSCURO)</b><span class="badge b-info">${State.themeMode}</span></div>
        <div class="seg-tabs" style="margin:0">
          <button class="seg-tab ${State.themeMode === 'AUTO' ? 'active' : ''}" onclick="setThemeMode('AUTO');openAppInfoModal()">Auto</button>
          <button class="seg-tab ${State.themeMode === 'LIGHT' ? 'active' : ''}" onclick="setThemeMode('LIGHT');openAppInfoModal()">Claro</button>
          <button class="seg-tab ${State.themeMode === 'DARK' ? 'active' : ''}" onclick="setThemeMode('DARK');openAppInfoModal()">Oscuro</button>
        </div>
      </div>

      <button class="btn btn-danger" style="width:100%;margin-bottom:10px" onclick="logoutSession()">🚪 Cerrar Sesión (Pedir Usuario y PIN)</button>

      <div class="subcard">
        <div class="sec-head"><b class="head-font">GENERADOR DE LLAVES (ADMIN)</b><span class="badge b-warn">PIN Admin</span></div>
        <div id="adminLockBox" class="row-gap">
          <input id="adminPinIn" class="inp" type="password" inputmode="numeric" maxlength="8" placeholder="PIN Administrador"/>
          <button class="btn btn-pri btn-sm" style="flex:0 0 auto" onclick="unlockAdminKeyGen('${nextMdus}')">🔑 Abrir</button>
        </div>
        <div id="adminKeyGenBox" class="hidden">
          <input id="genName" class="inp" placeholder="Nombre completo" style="margin-bottom:6px"/>
          <input id="genEmail" class="inp" placeholder="Correo electrónico" style="margin-bottom:6px"/>
          <input id="genUser" class="inp" value="${nextMdus}" placeholder="Usuario MDUS" style="margin-bottom:8px"/>
          <button class="btn btn-pri btn-sm" style="width:100%;margin-bottom:8px" onclick="generateAdminKeyNow()">Generar Llave de Activación</button>
          <div id="genResultBox" class="hidden card" style="margin:0"></div>
        </div>
      </div>

      <div class="subcard" style="text-align:center;background:linear-gradient(135deg,rgba(11,94,215,.12),rgba(0,180,216,.14))">
        <span class="badge b-info">CRÉDITOS DE DESARROLLO</span>
        <div class="head-font" style="font-size:20px;font-weight:800;margin-top:4px">MCL & GEMINI</div>
      </div>`);
  }
  function unlockAdminKeyGen() {
    if ((document.getElementById('adminPinIn') as HTMLInputElement).value.trim() !== ADMIN_MASTER_PIN) return toast('PIN de administrador incorrecto');
    document.getElementById('adminLockBox')?.classList.add('hidden');
    document.getElementById('adminKeyGenBox')?.classList.remove('hidden');
    toast('Generador de llaves desbloqueado');
  }
  function generateAdminKeyNow() {
    const n = (document.getElementById('genName') as HTMLInputElement).value.trim();
    const e = (document.getElementById('genEmail') as HTMLInputElement).value.trim();
    const u = normalizeMdUserCode((document.getElementById('genUser') as HTMLInputElement).value) || `MDUS-${String(State.mdusSeq).padStart(3, '0')}`;
    if (!n || !e || !u) return toast('Completa Nombre, Correo y Usuario');
    const key = computeActivationKey(n, e, u);
    const m = u.match(/^MDUS-(\d+)$/);
    if (m) {
      State.mdusSeq = Math.max(State.mdusSeq, parseInt(m[1], 10) + 1);
      localStorage.setItem(LS_KEYS.MDUS_SEQ, String(State.mdusSeq));
    }
    const msg = `*Llave de Activación · Refacciones MD*\nUsuario: *${u}*\nNombre: ${n}\nCorreo: ${e}\nLlave de Activación: *${key}*`;
    (window as any)._genMsg = msg;
    const box = document.getElementById('genResultBox');
    if (box) {
      box.classList.remove('hidden');
      box.innerHTML = `<div style="font-size:12px;color:var(--muted)">Llave generada para ${esc(u)}:</div>
        <div class="mono" style="font-size:20px;font-weight:800;color:var(--primary);margin:4px 0 8px 0">${esc(key)}</div>
        <div class="grid-2"><button class="btn btn-sec btn-sm" onclick="copyText(window._genMsg,'Llave copiada')">📋 Copiar</button>
        <button class="btn btn-green btn-sm" onclick="shareViaSystemMenu(window._genMsg,'Llave · ${esc(u)}')">📤 Compartir</button></div>`;
    }
  }

  // ---------- Modales y Descargas ----------
  function openModal(html: string) {
    const body = document.getElementById('modalBody');
    if (body) body.innerHTML = html;
    document.getElementById('modalRoot')?.classList.remove('hidden');
  }
  function closeModal() {
    document.getElementById('modalRoot')?.classList.add('hidden');
  }
  function downloadBlob(content: string, mime: string, filename: string) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([content], {type: mime}));
    a.download = filename;
    a.click();
  }

  // Exponer API global para los handlers inline del HTML original
  Object.assign(window, {
    State,
    toggleThemeQuick,
    setThemeMode,
    submitLogin,
    startDemoSession,
    switchLoginView,
    togglePinVis,
    shareActivationRequest,
    emailActivationRequest,
    completeActivation,
    logoutSession,
    selectTab,
    renderTabContent,
    processBatchQuote,
    addToPublicCart,
    updPublicCart,
    buildPublicOrderText,
    openUnavailMailModal,
    generateBatchPng,
    downloadStandalonePublicHtml,
    addCobDays,
    runCobFilter,
    addCobExtraSheet,
    exportCobConcentradoXlsx,
    openCobMailTableModal,
    buildMailTable,
    copyHtmlTable,
    exportMailTableXlsx,
    applyEnvFilter,
    toggleVenExp,
    exportVentasXlsx,
    exportDesgloseXlsx,
    appendQuickClient,
    saveBulkClients,
    restoreDefault63Clients,
    saveExtraCols,
    openPurgePinModal,
    verifyPinAndPurge,
    handleExcelUpload,
    openAppInfoModal,
    unlockAdminKeyGen,
    generateAdminKeyNow,
    openModal,
    closeModal,
    copyText,
    shareViaSystemMenu,
    toast,
    formatDMY,
  });

  // ---------- Arranque ----------
  loadLocalData();
  applyTheme();
  renderAuthOrApp();
}
