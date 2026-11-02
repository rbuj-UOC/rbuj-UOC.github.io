const defaultAcademicYear = "2026-27";

const preuMatricula = {
  "2010-11": { MUPLL: 1641.90, MNET: 3200 },
  "2011-12": { ENG: 460.34, MISTIC: 624.85, MUEI: 1751.08, MUPLL: 538.31 },
  "2012-13": { ENG: 460.17, MUPLL: 786.60 },
  "2013-14": { MUEI: 16.40, MUPLL: 729.04 },
  "2023-24": { ENG: 285.40, MUDLAW: 2517.74, MUEI: 582.97 },
  "2024-25": { MUCD: 974.18, MUDLAW: 2057.43, MUEI: 611.36 },
  "2025-26": { JavaScript: 371, MUBB: 718.65, MUCD: 2455.08, "MUEI-24": 2960.81, Python: 371 },
  "2026-27": { FC: 241.50, MUBB: 2355.56, MUCD: 1002.09, MUCP: 2342.57 },
  "2027-28": { MUBB: 1153.83, MUCP: 1287.74, "MUEI-24": 1442.13 },
  "2028-29": { "MUEI-24": 876.17 }
};

// Dades de totes les gràfiques amb les estadístiques dels màsters
const courses = [
  { title: "Escola d'idiomes: English", label: "ENG", totals: 32 },
  { title: "Escola de programació: JavaScript", label: "JavaScript", totals: 36 },
  { title: "Escola de programació: Python", label: "Python", totals: 36 },
  { title: "Formació complementària", label: "FC", totals: 1 },
  { title: "Màster en .NET", label: "MNET", totals: 32 },
  { title: "Màster interuniversitari en seguretat de les TIC", label: "MISTIC", totals: 60 },
  { title: "Màster universitari en analisi i visualització de dades aplicades", label: "MUVDA", totals: 66 },
  { title: "Màster universitari en bioinformàtica i bioestadística", label: "MUBB", totals: 70 },
  { title: "Màster universitari en ciberseguretat i privadesa", label: "MUCP", totals: 60 },
  { title: "Màster universitari en ciències de dades", label: "MUCD", totals: 72 },
  { title: "Màster universitari en desenvolupament de llocs i aplicacions web", label: "MUDLAW", totals: 60 },
  { title: "Màster universitari en enginyeria informàtica", label: "MUEI", totals: 80 },
  { title: "Màster universitari en enginyeria informàtica", label: "MUEI-24", totals: 96 },
  { title: "Màster universitari en programari lliure", label: "MUPLL", totals: 60 }
];

const subjects = [
  /* MNET */
  { id: "NET.001", name: "Desenvolupament d'aplicacions WinForms, ASP.NET i Mobile", credits: 8, year: [], course: ["MNET"] },
  { id: "NET.002", name: "Eines de desenvolupament empresarial: T.System, Sharepoint i Biztalk", credits: 8, year: [], course: ["MNET"] },
  { id: "NET.003", name: "Fonaments de Microsoft .NET Framework", credits: 8, year: [], course: ["MNET"] },
  { id: "NET.004", name: "Serveis SQL Server per a aplicacions MS .NET", credits: 8, year: [], course: ["MNET"] },
  /* MUPLL */
  { id: "M2.002", name: "Administració de sistemes GNU/Linux", credits: 5, year: ["2010-11"], course: ["MUPLL"], url: "http://hdl.handle.net/10609/215" },
  { id: "M2.001", name: "Introducció al programari lliure", credits: 5, year: ["2010-11"], course: ["MUPLL"], url: "http://hdl.handle.net/10609/202" },
  { id: "M2.005", name: "Xarxes obertes", credits: 5, year: ["2010-11"], course: ["MUPLL"], url: "http://hdl.handle.net/10609/207" },
  { id: "M2.052", name: "Sistemes distribuïts en entorns de programari lliure", credits: 5, year: ["2010-11"], course: ["MUPLL"], url: "http://hdl.handle.net/10609/54661" },
  { id: "M2.003", name: "Administració avançada de sistemes GNU/Linux", credits: 5, year: ["2010-11"], course: ["MUPLL"], url: "http://hdl.handle.net/10609/61205" },
  { id: "M2.004", name: "Implantació de sistemes de programari lliure", credits: 5, year: ["2010-11"], course: ["MUPLL"], url: "http://hdl.handle.net/10609/205" },
  { id: "M2.007", name: "Aspectes avançats de seguretat en xarxes", credits: 5, year: ["2010-11"], course: ["MUPLL"], url: "http://hdl.handle.net/10609/201" },
  { id: "M2.008", name: "Desenvolupament d'aplicacions web", credits: 5, year: ["2011-12"], course: ["MUPLL"], url: "http://hdl.handle.net/10609/199" },
  { id: "M2.010", name: "Introducció al desenvolupament de programari", credits: 5, year: ["2011-12"], course: ["MUPLL"], url: "http://hdl.handle.net/10609/192" },
  { id: "M2.054", name: "TFM", credits: 15, year: ["2012-13", "2013-14"], course: ["MUPLL"] },
  /* MISTIC */
  { id: "M1.702", name: "Identitat digital", credits: 6, year: ["2011-12"], course: ["MISTIC"], url: "http://hdl.handle.net/10609/76245" },
  { id: "M1.701", name: "Vulnerabilitats de seguretat", credits: 6, year: ["2011-12"], course: ["MISTIC", "MUCP"], url: "http://hdl.handle.net/10609/55581" },
  /* MUDLAW */
  { id: "M1.909", name: "Disseny d'interfícies interactives", credits: 6, year: ["2023-24"], course: ["MUDLAW"] },
  { id: "M4.252", name: "HTML i CSS", credits: 6, year: ["2023-24"], course: ["MUDLAW"] },
  { id: "M4.253", name: "Programació JavaScript per a programadors", credits: 6, year: ["2023-24"], course: ["MUDLAW"] },
  { id: "M4.254", name: "Desenvolupament front-end amb frameworks JavaScript", credits: 6, year: ["2023-24"], course: ["MUDLAW"] },
  { id: "M4.255", name: "Desenvolupament back-end amb PHP", credits: 6, year: ["2023-24"], course: ["MUDLAW"] },
  { id: "M4.257", name: "Eines HTML i CSS I", credits: 6, year: ["2023-24"], course: ["MUDLAW"] },
  { id: "M4.256", name: "Desenvolupament front-end avançat", credits: 6, year: ["2024-25"], course: ["MUDLAW"] },
  { id: "M4.258", name: "Eines HTML i CSS II", credits: 6, year: ["2024-25"], course: ["MUDLAW"] },
  { id: "M4.259", name: "TFM", credits: 12, year: ["2024-25"], course: ["MUDLAW"] },
  /* ENG */
  { id: "00.023", name: "English A1.1", credits: 4, year: ["2011-12"], course: ["ENG"] },
  { id: "00.024", name: "English A1.2", credits: 4, year: ["2011-12"], course: ["ENG"] },
  { id: "00.025", name: "English A2.1", credits: 4, year: ["2013-14"], course: ["ENG"] },
  { id: "00.096", name: "English A2.2", credits: 4, year: ["2023-24"], course: ["ENG"] },
  { id: "eng-b1.1", name: "English B1.1", credits: 4, year: [], course: ["ENG"] },
  { id: "eng-b1.2", name: "English B1.2", credits: 4, year: [], course: ["ENG"] },
  { id: "eng-b2.1", name: "English B2.1", credits: 4, year: [], course: ["ENG"] },
  { id: "eng-b2.2", name: "English B2.2", credits: 4, year: [], course: ["ENG"] },
  /* EdP */
  { id: "12.201", name: "Python A1", credits: 6, year: [], course: ["Python"] },
  { id: "12.202", name: "Python A2", credits: 6, year: [], course: ["Python"] },
  { id: "12.205", name: "Python B1", credits: 6, year: [], course: ["Python"] },
  { id: "12.207", name: "Python B2", credits: 6, year: [], course: ["Python"] },
  { id: "12.213", name: "Python C1", credits: 6, year: ["2025-26"], course: ["Python"] },
  { id: "11.204", name: "JavaScript A1", credits: 6, year: [], course: ["JavaScript"] },
  { id: "11.203", name: "JavaScript A2", credits: 6, year: [], course: ["JavaScript"] },
  { id: "11.206", name: "JavaScript B1", credits: 6, year: [], course: ["JavaScript"] },
  { id: "11.208", name: "JavaScript B2", credits: 6, year: [], course: ["JavaScript"] },
  { id: "11.212", name: "JavaScript C1", credits: 6, year: ["2025-26"], course: ["JavaScript"] },
  /* MUCD */
  { id: "M2.991", name: "Aprenentatge automàtic", credits: 6, year: [], course: ["MUCD"] },
  { id: "M2.888", name: "Bases de dades analítiques", credits: 6, year: ["2024-25"], course: ["MUCD"] },
  { id: "M2.503", name: "Programació per a la ciència de dades", credits: 6, year: ["2024-25"], course: ["MUCD"], url: "https://github.com/rbuj-UOC/python_datascience/" },
  { id: "M2.990", name: "Anàlisi estadística", credits: 6, year: ["2025-26"], course: ["MUCD"], url: "http://hdl.handle.net/10609/151790" },
  { id: "M2.950", name: "Fonaments de la ciència de dades", credits: 6, year: ["2025-26"], course: ["MUCD"], url: "https://hdl.handle.net/10609/141586" },
  { id: "M2.951", name: "Tipologia i cicle de vida de les dades", credits: 6, year: ["2025-26"], course: ["MUCD"], url: "https://hdl.handle.net/10609/148646" },
  { id: "M2.959", name: "Visualització de dades", credits: 6, year: ["2025-26"], course: ["MUCD"], url: "https://hdl.handle.net/10609/141606" },
  { id: "M2.975", name: "Deep learning", credits: 6, year: ["2025-26"], course: ["MUCD"] },
  { id: "M2.958", name: "Anàlisi de dades en entorns Big Data", credits: 6, year: ["2025-26"], course: ["MUCD"] },
  { id: "M2.989", name: "Arquitectures de bases de dades no relacionals", credits: 6, year: ["2025-26"], course: ["MUCD"] },
  { id: "M2.961", name: "TFM", credits: 12, year: ["2026-27"], course: ["MUCD"] },
  /* MUEI */
  { id: "M2.959b", name: "Visualització de dades", credits: 6, year: [], course: ["MUEI", "MUEI-24"] },
  { id: "M1.770b", name: "Fonaments de ciberseguretat", credits: 6, year: [], course: ["MUEI", "MUEI-24"] },
  { id: "M1.207", name: "Sistemes de gestió de la seguretat de la informació", credits: 6, year: ["2011-12"], course: ["MUEI", "MUEI-24"], url: "http://hdl.handle.net/10609/146178" },
  { id: "M1.208", name: "Tecnologia i desenvolupament en dispositius mòbils", credits: 6, year: ["2011-12"], course: ["MUEI", "MUEI-24"], url: "http://hdl.handle.net/10609/9581" },
  { id: "05.582", name: "Intel·ligència artificial", credits: 6, year: ["2011-12"], course: ["MUEI", "MUEI-24"], url: "http://hdl.handle.net/10609/148038" },
  { id: "M1.204", name: "Intel·ligència artificial avançada", credits: 6, year: ["2011-12"], course: ["MUEI", "MUEI-24"], url: "http://hdl.handle.net/10609/14281" },
  { id: "M1.306", name: "Plataformes de publicació i distribució", credits: 6, year: ["2023-24"], course: ["MUEI", "MUEI-24"], url: "http://hdl.handle.net/10609/69045" },
  { id: "M1.202", name: "Enginyeria de la usabilitat", credits: 6, year: ["2024-25"], course: ["MUEI", "MUEI-24"], url: "https://openaccess.uoc.edu/handle/10609/9583" },
  { id: "M1.209", name: "Computació d'altes prestacions", credits: 6, year: ["2024-25"], course: ["MUEI", "MUEI-24"], url: "https://openaccess.uoc.edu/handle/10609/140766" },
  { id: "M1.205", name: "Simulació", credits: 6, year: ["2011-12", "2027-28"], course: ["MUEI", "MUEI-24"] },
  { id: "M1.203", name: "Tècniques avançades d'enginyeria del programari", credits: 6, year: ["2023-24", "2027-28"], course: ["MUEI", "MUEI-24"] },
  { id: "M1.210", name: "Sistemes distribuïts a gran escala", credits: 6, year: ["2027-28"], course: ["MUEI", "MUEI-24"] },
  { id: "M1.200", name: "Gestió avançada de projectes TIC", credits: 6, year: ["2011-12", "2027-28"], course: ["MUEI", "MUEI-24"] },
  { id: "M1.731", name: "Direcció estratègica de sistemes i tecnologies de la informació", credits: 6, year: ["2027-28"], course: ["MUEI", "MUEI-24"] },
  { id: "M1.211", name: "TFM", credits: 12, year: ["2028-29"], course: ["MUEI", "MUEI-24"] },
  /* MUBB */
  { id: "M0.152", name: "Programació per a la bioinformàtica", credits: 5, year: [], course: ["MUBB"] },
  { id: "M0.155", name: "Inferència estadística", credits: 5, year: [], course: ["MUBB"] },
  { id: "M0.163", name: "Machine Learning", credits: 5, year: [], course: ["MUBB"] },
  { id: "M0.153", name: "Programari per a l'anàlisi de dades", credits: 5, year: ["2025-26"], course: ["MUBB"] },
  { id: "M0.150", name: "Biologia molecular", credits: 5, year: ["2025-26"], course: ["MUBB"] },
  { id: "M7.159", name: "Biologia estructural", credits: 5, year: ["2026-27"], course: ["MUBB"] },
  { id: "M7.154", name: "Genòmica computacional", credits: 5, year: ["2026-27"], course: ["MUBB"] },
  { id: "M0.156", name: "Regressió, models i mètodes", credits: 5, year: ["2026-27"], course: ["MUBB"] },
  { id: "M0.157", name: "Anàlisi de dades òmiques", credits: 5, year: ["2026-27"], course: ["MUBB"] },
  { id: "M0.161", name: "Anàlisi de supervivència i dades longitudinals", credits: 5, year: ["2026-27"], course: ["MUBB"] },
  { id: "M0.151", name: "Eines informàtiques per a la bioinformàtica", credits: 5, year: ["2026-27"], course: ["MUBB"] },
  { id: "M0.167", name: "TFM", credits: 15, year: ["2027-28"], course: ["MUBB"] },
  /* MUCP */
  { id: "M1.771", name: "Privadesa", credits: 6, year: [], course: ["MUCP"] },
  { id: "M1.709", name: "Sistemes de gestió de la seguretat", credits: 6, year: [], course: ["MUCP"] },
  { id: "M1.204-b", name: "Intel·ligència artificial avançada", credits: 6, year: [], course: ["MUCP"] },
  { id: "M1.769", name: "Legislació i protecció de dades", credits: 6, year: ["2026-27"], course: ["MUCP"] },
  { id: "M1.772", name: "Seguretat i pentesting de servidors de dades", credits: 6, year: ["2026-27"], course: ["MUCP"] },
  { id: "M1.773", name: "Seguretat i pentesting de sistemes", credits: 6, year: ["2026-27"], course: ["MUCP"] },
  { id: "M1.711", name: "Anàlisi forense", credits: 6, year: ["2026-27"], course: ["MUCP"] },
  { id: "M1.770", name: "Fonaments de ciberseguretat", credits: 6, year: ["2026-27"], course: ["MUCP"] },
  { id: "M1.777", name: "Seguretat en cloud computing", credits: 6, year: [], course: ["MUCP"] },
  { id: "M1.779", name: "TFM", credits: 12, year: ["2027-28"], course: ["MUCP"] },
  /* FC */
  { id: "OP.304", name: "Claus de la IA generativa en les TIC", credits: 1, year: ["2026-27"], course: ["FC"] },
  /* MUVDA */
  { id: "M3.871", name: "Anàlisi estadística multivariant i inferència estadística", credits: 6, year: [], course: ["MUVDA"] },
  { id: "M3.883", name: "Modelització, predicció i optimització en aprenentatge automàtic", credits: 6, year: [], course: ["MUVDA"] },
  { id: "M3.870", name: "Preguntes analítiques, dades, coneixement i IA", credits: 6, year: [], course: ["MUVDA"] },
  { id: "M3.874", name: "Visualització de dades", credits: 6, year: [], course: ["MUVDA"] },
  { id: "M3.872", name: "Instruments qualitatius d'anàlisi i presentació de dades", credits: 6, year: ["2028-29"], course: ["MUVDA"] },
  { id: "M3.873", name: "Disseny de la investigació i models d'anàlisi", credits: 6, year: ["2028-29"], course: ["MUVDA"] },
  { id: "M3.876", name: "Analítica de persones i recursos humans", credits: 6, year: ["2028-29"], course: ["MUVDA"] },
  { id: "MUVDA-01", name: "Analítica de clients i usuaris", credits: 6, year: ["2028-29"], course: ["MUVDA"] },
  { id: "M3.878", name: "Analítica d'operacions i logística", credits: 6, year: ["2028-29"], course: ["MUVDA"] },
  { id: "MUVDA-09", name: "TFM", credits: 12, year: ["2028-29"], course: ["MUVDA"] },
];

// -----------------
// menú de navegació
// -----------------

function generarMenuNavegacio() {
  const navList = document.querySelector("header nav");
  if (!navList) return;
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const links = [
    { href: "index.2010-11.html", label: "2010/11" },
    { href: "index.2011-12.html", label: "2011/12" },
    { href: "index.2012-13.html", label: "2012/13" },
    { href: "index.2013-14.html", label: "2013/14" },
    { href: "index.2023-24.html", label: "2023/24" },
    { href: "index.2024-25.html", label: "2024/25" },
    { href: "index.2025-26.html", label: "2025/26" },
    { href: "index.html", label: "2026/27" },
    { href: "index.2027-28.html", label: "2027/28" },
    { href: "index.2028-29.html", label: "2028/29" }
  ];
  if (navList.children.length > 0 && navList.querySelector("a.navigation__link--current")) return;
  navList.innerHTML = "";
  links.forEach(link => {
    const li = document.createElement("li");
    const a = document.createElement("a");

    a.href = link.href;
    a.textContent = link.label;

    if (link.href === currentPage) {
      a.classList.add("navigation__link--current");
    }

    li.appendChild(a);
    navList.appendChild(li);
  });
}

// Funció per copiar al porta-retalls l'ordre d'instal·lació
function myFunction() {
  navigator.clipboard.writeText('/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/rbuj-UOC/rbuj-UOC.github.io/refs/heads/main/init.sh)"');
}

// Calcula el preu acumulat fins al curs acadèmic de la pàgina
function getPreuMatricula() {
  const year = getAcademicYear();
  const prices = {};

  if (!year) return prices;

  Object.entries(preuMatricula).forEach(([academicYear, increments]) => {
    if (academicYear > year) return;

    Object.entries(increments).forEach(([course, increment]) => {
      prices[course] = Math.round(((prices[course] || 0) + increment) * 100) / 100;
    });
  });

  return prices;
}

function getAcademicYear() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  if (currentPage === "index.html") return defaultAcademicYear;
  return currentPage.match(/^index\.(\d{4}-\d{2})\.html$/)?.[1] ?? null;
}

function getPieChartConfig() {
  const year = getAcademicYear();
  if (!year) return { title: "" };

  const startYear = Number(year.slice(0, 4));
  return { title: `Distribució dels crèdits del curs ${startYear}-${startYear + 1}` };
}

// Carrega el contingut HTML de tots els elements amb include-html, incloent els recursius
async function loadIncludeHTML() {
  let elements = document.querySelectorAll('[include-html]');
  let iterations = 0;

  // Permet fins a 10 nivells d'include-html recursiu
  while (elements.length > 0 && iterations < 10) {
    iterations++;

    await Promise.all(
      Array.from(elements).map(async (el) => {
        const file = el.getAttribute('include-html');
        if (!file) return;

        try {
          const response = await fetch(file);
          if (!response.ok) {
            throw new Error(`Error ${response.status}: no s'ha pogut carregar ${file}`);
          }

          const html = await response.text();

          // Inserim el contingut dins l'element
          el.innerHTML = html;

          // Eliminem l'atribut per evitar recàrregues
          el.removeAttribute('include-html');

        } catch (error) {
          console.error(`Error carregant el contingut de ${file}:`, error);
          el.removeAttribute('include-html');
        }
      })
    );

    // Tornem a buscar nous includes que hagin aparegut dins el contingut carregat
    elements = document.querySelectorAll('[include-html]');
  }
}

function renderEnrolledSubjects() {
  const year = getAcademicYear();
  if (!year) return;

  subjects.filter(subject => subject.year.includes(year)).forEach(subject => {
    const dashboard = subject.course
      .map(label => document.getElementById(label)?.closest(".course")?.querySelector(".dashboard"))
      .find(Boolean);

    if (!dashboard) {
      console.error(`No course dashboard found for enrolled subject ${subject.id} in ${year}.`);
      return;
    }

    const subjectElement = document.createElement("div");
    subjectElement.id = subject.id;
    subjectElement.className = "subject subject--wip";

    const heading = document.createElement("h3");
    if (subject.url) {
      const link = document.createElement("a");
      link.href = subject.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = subject.name;
      heading.appendChild(link);
    } else {
      heading.textContent = subject.name;
    }
    subjectElement.appendChild(heading);
    dashboard.appendChild(subjectElement);
  });
}

// Càlcul de crèdits de cada màster/curs a partir de les assignatures presents al DOM
function calcularCredits() {
  const sumCreditsFromSubjects = (elements) => {
    let total = 0;

    elements.forEach(el => {
      const subjectId = el.id; // coincideix amb subjects[].id

      const subject = subjects.find(s => s.id === subjectId);
      // skip elements with class "subject--tbd"
      if (subject && !el.classList.contains('subject--tbd')) total += subject.credits;
    });

    return total;
  };

  courses.forEach(course => {
    const h2Element = document.getElementById(course.label);
    const courseContainer = h2Element ? h2Element.closest('.course--static, .course') : null;

    if (courseContainer) {
      course.matriculats = sumCreditsFromSubjects(courseContainer.querySelectorAll('.subject.subject--wip'));
      course.convalidats = sumCreditsFromSubjects(courseContainer.querySelectorAll('.subject.subject--validated'));
      course.anivelladors = sumCreditsFromSubjects(courseContainer.querySelectorAll('.subject.subject--level'));

      const aprovatsElements = courseContainer.querySelectorAll('.subject:not(.subject--wip):not(.subject--validated):not(.subject--level):not(.tbd):not(.subject--q1):not(.subject--q2)');
      course.aprovats = sumCreditsFromSubjects(aprovatsElements);

      const totalCreditsObtinguts = course.convalidats + course.aprovats + course.anivelladors;
      const targetTotal = course.totals !== undefined ? course.totals : course.total;

      course.completat = (totalCreditsObtinguts === targetTotal);
    } else {
      course.matriculats = 0;
      course.convalidats = 0;
      course.anivelladors = 0;
      course.aprovats = 0;
      course.completat = false;
    }
  });
}

// Mostrar els crèdits ECTS aprovats + anivelladors al final del títol de cada màster
function actualitzarTitolsCredits() {
  courses.forEach(course => {
    const layout__container = document.getElementById(course.label);
    if (layout__container) {
      const existingSpan = layout__container.querySelector('.credits-info');
      if (existingSpan) existingSpan.remove();

      const credits = document.createElement("span");
      credits.className = "credits-info";
      credits.textContent = `${course.title} (${course.aprovats + course.anivelladors} ECTS)`;
      layout__container.appendChild(credits);
    }
  });
}

// Generar el footer__copyright dinàmicament
function actualitzarCopyright() {
  const copyrightYear = new Date().getFullYear();
  const copyrightText = '© ' + copyrightYear + ' Robert Buj';
  const copyrightElement = document.getElementById('footer__copyright-year');
  if (copyrightElement) {
    copyrightElement.textContent = copyrightText;
  }
}


// Obtenir els colors CSS definits a :root
const css = getComputedStyle(document.documentElement);

// Colors base i destacats
const baseColor = css.getPropertyValue('--color-menu').trim();
const highlightColor = css.getPropertyValue('--color-active-menu').trim();
const gridColor = 'rgba(243,240,202,0.2)';
const mainColor = css.getPropertyValue('--color-principal').trim();
const ternaryColor = css.getPropertyValue('--color-terciari').trim();
const quaternaryColor = css.getPropertyValue('--color-quaternari').trim();
const quinaryColor = css.getPropertyValue('--color-quinari').trim();
const sixColor = css.getPropertyValue('--color-sis').trim();
const sevenColor = css.getPropertyValue('--color-set').trim();
const eightColor = css.getPropertyValue('--color-vuit').trim();

// ----------------------------------------------
// Gràfica de barres de crèdits ECTS per semestre
// ----------------------------------------------
function plotGraficaCredits() {
  const ctx = document.getElementById('graficaCredits');
  ctx.height = 200;
  ctx.width = ctx.parentElement.offsetWidth;

  // Suma els crèdits una sola vegada per curs
  const creditsByYear = new Map();
  subjects.forEach(subject => {
    subject.year.forEach(year => {
      creditsByYear.set(year, (creditsByYear.get(year) ?? 0) + subject.credits);
    });
  });

  const years = [...creditsByYear.keys()].sort();
  const data = years.map(year => creditsByYear.get(year));
  const mean = data.length
    ? data.reduce((sum, value) => sum + value, 0) / data.length
    : 0;

  // Detectar el curs actual a partir de la URL
  const currentLabel = getAcademicYear();
  const backgroundColors = years.map(year =>
    year === currentLabel ? highlightColor : baseColor
  );

  // Plugin per pintar intervals de fons
  const intervalsBackground = {
    id: 'intervalsBackground',
    beforeDraw(chart, args, options) {
      const { ctx, chartArea, scales } = chart;
      const yScale = scales.y;

      const intervals = options.intervals || [];

      intervals.forEach(interval => {
        const yTop = yScale.getPixelForValue(interval.max);
        const yBottom = yScale.getPixelForValue(interval.min);

        ctx.save();
        ctx.fillStyle = interval.color;
        ctx.fillRect(chartArea.left, yTop, chartArea.right - chartArea.left, yBottom - yTop);
        ctx.restore();
      });
    }
  };

  // Plugin per dibuixar una línia horitzontal
  const redLine = {
    id: 'redLine',
    afterDraw(chart, args, options) {
      const { ctx, chartArea, scales } = chart;
      const yScale = scales.y;

      const value = options.value; // valor Y on dibuixar la línia
      const y = yScale.getPixelForValue(value);

      ctx.save();
      ctx.strokeStyle = options.color || 'red';
      ctx.lineWidth = options.width || 2;

      ctx.beginPath();
      ctx.moveTo(chartArea.left, y);
      ctx.lineTo(chartArea.right, y);
      ctx.stroke();

      ctx.restore();
    }
  };

  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: years,
      datasets: [{
        label: 'Crèdits ECTS',
        data,
        backgroundColor: backgroundColors,
        borderWidth: 0
      }]
    },
    options: {
      responsive: true,
      onClick: (_evt, elements) => {
        if (elements.length === 0) return;
        const year = years[elements[0].index];
        window.location.href = year === defaultAcademicYear
          ? "index.html"
          : `index.${year}.html`;
      },
      plugins: {
        intervalsBackground: {
          intervals: [
            { min: 0, max: 24, color: 'rgba(25, 38, 85, 0.40)' }, // temps complet
            { min: 24, max: 36, color: 'rgba(25, 38, 85, 0.30)' }, // temps complet
            { min: 36, max: 48, color: 'rgba(25, 38, 85, 0.20)' }, // parcial
            { min: 48, max: 60, color: 'rgba(25, 38, 85, 0.10)' }  // alta dedicació
          ]
        },
        redLine: {
          value: mean,
          color: 'red',
          width: 2
        },
        legend: {
          display: false,
          labels: { color: quaternaryColor }
        },
        title: {
          display: true,
          text: 'Crèdits ECTS per semestre',
          color: quaternaryColor,
          font: {
            family: "'Lora', serif",
            size: 16
          }
        }
      },
      scales: {
        x: {
          ticks: { color: quaternaryColor },
          grid: { color: gridColor }
        },
        y: {
          ticks: { color: quaternaryColor },
          grid: { color: gridColor }
        }
      }
    },
    plugins: [intervalsBackground, redLine]
  });
}

// --------------------------------------------------
// Gràfica circular amb els crèdits del curs/semestre
// --------------------------------------------------
function plotGraficaPercentatge() {
  const pieChartCanvas = document.getElementById("graficaPercentatge");

  if (pieChartCanvas) {
    pieChartCanvas.style.display = "block";
    pieChartCanvas.style.margin = "0";
    const matriculatedCourses = courses.filter(course => course.matriculats > 0);
    const pieLabels = matriculatedCourses.map(course => course.label);
    const pieValues = matriculatedCourses.map(course => course.matriculats);

    const config = getPieChartConfig();
    if (pieLabels.length > 0 && pieValues.length > 0) {
      config.labels = pieLabels;
      config.data = pieValues;
    }

    new Chart(pieChartCanvas, {
      type: 'pie',
      data: {
        labels: config.labels,
        datasets: [{
          data: config.data,
          backgroundColor: [sixColor, sevenColor, quinaryColor, eightColor],
          borderColor: quaternaryColor,
          borderWidth: 2
        }]
      },
      options: {
        responsive: false,
        layout: { padding: 0 },
        plugins: {
          legend: {
            position: "right",
            labels: {
              color: quaternaryColor,
              padding: 20,
              boxWidth: 12
            }
          },
          title: {
            display: true,
            text: config.title,
            color: quaternaryColor,
            font: {
              family: "'Lora', serif",
              size: 16
            },
            align: "start"
          }
        }
      }
    });
  }
}

// -----------------------------------------------
// Gràfiques amb l'estat dels crèdits dels màsters
// -----------------------------------------------
function plotCreditsChartsGrid() {
  const layout__container = document.getElementById("creditsChartsGrid");

  courses.forEach((course, index) => {
    // si no existeix el contenidor, no fem res
    if (!document.getElementById(course.label)) {
      return;
    }

    // Si l'element estat completat, no el mostrem
    if (course.completat) {
      return;
    }

    // Crear contenidor de cada gràfica
    const box = document.createElement("div");
    box.className = "chart-box";

    // Títol
    const title = document.createElement("div");
    title.className = "chart-title";
    title.textContent = course.title;
    box.appendChild(title);

    // Canvas
    const canvas = document.createElement("canvas");
    canvas.id = "chart" + index;
    box.appendChild(canvas);

    layout__container.appendChild(box);

    // Calculem els crèdits restants (assegura que no sigui inferior a 0)
    const restants = Math.max(0, course.totals - (course.aprovats + course.anivelladors + course.convalidats + course.matriculats));

    // Crear gràfica Chart.js
    new Chart(canvas, {
      type: "doughnut",
      data: {
        labels: ["Crèdits anivelladors", "Crèdits aprovats", "Crèdits convalidats", "Crèdits matriculats", "Crèdits restants"],
        datasets: [{
          data: [course.anivelladors, course.aprovats, course.convalidats, course.matriculats, restants],
          backgroundColor: [eightColor, sixColor, quinaryColor, ternaryColor, sevenColor],
          borderColor: quaternaryColor,
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: false,
            position: "bottom",
            labels: {
              color: quaternaryColor
            }
          }
        }
      }
    });
  });
}

// ----------------------------------------------
// dashboard de crèdits ECTS per semestre
// ----------------------------------------------

function inicialitzarDashboard() {
  // Arrel del dashboard
  const dashboard = document.getElementById("dashboard");
  if (!dashboard) return;

  dashboard.innerHTML = "";

  // 1) <canvas id="graficaCredits">
  const canvasCredits = document.createElement("canvas");
  canvasCredits.id = "graficaCredits";
  dashboard.appendChild(canvasCredits);

  // 2) <div class="clone-list">
  const containerLlistaClonar = document.createElement("div");
  containerLlistaClonar.classList.add("clone-list");

  // 2.1) <div id="clonar"> + llista generada
  const clonar = document.createElement("div");
  clonar.id = "clonar";

  // Crear la taula
  const table = document.createElement("table");
  table.classList.add("course__table");

  // Crear capçalera
  const thead = document.createElement("thead");
  const headerRow = document.createElement("tr");

  ["Nom", "Crèdits", "Preu (€)"].forEach(text => {
    const th = document.createElement("th");
    th.textContent = text;
    headerRow.appendChild(th);
  });

  thead.appendChild(headerRow);
  table.appendChild(thead);

  // Cos de la taula
  const tbody = document.createElement("tbody");

  let totalCredits = 0;
  let totalPreu = 0;
  const preus = getPreuMatricula();

  courses.forEach(course => {
    if (!document.getElementById(course.label)) {
      return;
    }

    const tr = document.createElement("tr");
    if (course.matriculats > 0) {
      tr.classList.add("course__row--enrolled");
    }

    // Nom del curs
    const tdNom = document.createElement("td");
    const a = document.createElement("a");
    a.href = `#${course.label}`;
    a.textContent = course.completat ? `🎓 ${course.title}` : course.title;
    tdNom.appendChild(a);

    // Crèdits
    const tdCredits = document.createElement("td");
    tdCredits.textContent = course.aprovats + course.convalidats + course.anivelladors + course.matriculats;

    // Preu
    const tdPreu = document.createElement("td");
    const preuCurs = preus[course.label] || 0;
    tdPreu.textContent = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: true }).format(preuCurs);

    // Sumar totals
    totalCredits += course.aprovats + course.convalidats + course.anivelladors + course.matriculats;
    totalPreu += preuCurs;

    tr.appendChild(tdNom);
    tr.appendChild(tdCredits);
    tr.appendChild(tdPreu);

    tbody.appendChild(tr);
  });

  table.appendChild(tbody);

  // Fila final de totals
  const tfoot = document.createElement("tfoot");
  const totalRow = document.createElement("tr");

  const tdTotalText = document.createElement("td");
  tdTotalText.textContent = "TOTAL";

  const tdTotalCredits = document.createElement("td");
  tdTotalCredits.textContent = totalCredits;

  const tdTotalPreu = document.createElement("td");
  tdTotalPreu.textContent = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: true }).format(totalPreu);

  totalRow.appendChild(tdTotalText);
  totalRow.appendChild(tdTotalCredits);
  totalRow.appendChild(tdTotalPreu);

  tfoot.appendChild(totalRow);
  table.appendChild(tfoot);

  // Afegir al contenidor
  clonar.appendChild(table);
  containerLlistaClonar.appendChild(clonar);

  // 2.2) <div id="percentatge"> + canvas
  const percentatge = document.createElement("div");
  percentatge.id = "percentatge";

  const canvasPercentatge = document.createElement("canvas");
  canvasPercentatge.id = "graficaPercentatge";

  percentatge.appendChild(canvasPercentatge);
  containerLlistaClonar.appendChild(percentatge);

  // Afegim el layout__container al dashboard
  dashboard.appendChild(containerLlistaClonar);

  // 3) <div id="creditsChartsGrid" class="credits-charts-grid">
  const grid = document.createElement("div");
  grid.id = "creditsChartsGrid";
  grid.classList.add("dashboard__charts");
  dashboard.appendChild(grid);

  plotGraficaCredits();
  plotGraficaPercentatge();
  plotCreditsChartsGrid();
}

// ----------------------------------------------
// Inicialitzar els botons per commutar la visibilitat de les assignatures
// ----------------------------------------------
function inicialitzarCursosExpandibles() {
  const courseElements = document.querySelectorAll('.course');
  courseElements.forEach(course => {
    // Oculta el botó d'expansió si el contingut del curs és estàtic (course--static")
    if (course.classList.contains('course--static')) return;
    if (course.querySelector('.course__toggle')) return;
    const dashboard = course.querySelector('.dashboard');
    if (dashboard) {
      const h2 = course.querySelector('h2');
      if (h2) {
        const expandBtn = document.createElement('button');
        expandBtn.className = 'course__toggle';
        expandBtn.textContent = '⥥';
        expandBtn.setAttribute('aria-label', 'Expandeix/col·lapsa totes les assignatures');
        h2.appendChild(expandBtn);
        expandBtn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          const subjectBodies = course.querySelectorAll('.subject__body');
          const allVisible = Array.from(subjectBodies).every(body => body.classList.contains('subject__body--visible'));
          subjectBodies.forEach((body) => {
            if (allVisible) {
              body.classList.remove('subject__body--visible');
            } else {
              body.classList.add('subject__body--visible');
            }
          });
          if (allVisible) {
            expandBtn.classList.remove('course__toggle--expanded');
          } else {
            expandBtn.classList.add('course__toggle--expanded');
          }
        });
      }
    }
  });
}

// Funció principal d'orquestració
async function init() {
  await loadIncludeHTML();
  renderEnrolledSubjects();
  generarMenuNavegacio();
  calcularCredits();
  actualitzarTitolsCredits();
  actualitzarCopyright();
  inicialitzarDashboard();
  inicialitzarCursosExpandibles();
}

// Exposar funcions al context global per a màxima flexibilitat
window.loadIncludeHTML = loadIncludeHTML;
window.includeHTML = loadIncludeHTML;
window.initApp = init;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
