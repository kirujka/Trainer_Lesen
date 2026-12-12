// Версия 3: якоря, подзаголовки, одна ловушка, повестки протоколов, карточки заданий БА.
// ---------- Teil 1: якорь задания → якорь в тексте объявления ----------
const A1 = {
 kol:["neue Kollegen korrekt ansprechen","правильно обращаться к новым коллегам","Duzen oder siezen?","на «ты» или на «Вы»?"],
 ent:["entlassen … sich dagegen wehren","уволили … хочет защищаться","Kündigungsschutzklagen … Klage bei Gericht","иски о защите от увольнения … иск в суд"],
 fre:["Ausbildung im Fremdsprachenbereich","обучение в сфере иностранных языков","Fremdsprachenkorrespondent","корреспондент со знанием иностранных языков"],
 wis:["Professor / Wissenschaftler … internationales Umfeld","профессор / учёный … международная среда","Wissenschaftler … Zusammenarbeit (Meeresforschung)","учёные … сотрудничество (морские исследования)"],
 wis2:["Professor / Wissenschaftler … internationales Umfeld","профессор / учёный … международная среда","Austauschprogramme zwischen internationalen Forschern","программы обмена между международными исследователями"],
 aus:["erste Berufserfahrungen im Ausland","первый опыт работы за границей","Job im Ausland … Auslandspraktikum","работа за границей … практика за рубежом"]
};
const T1v1 = {a:["Sprachreise … fremde Sprache","языковая поездка … иностранный язык"],d:["Ihr Recht durchsetzen … Scheidung","добиться своего права … развод"],f:["Begrüßung am Telefon","приветствие по телефону"]};
const ANC1 = {
 "1-1":{p:{1:A1.kol,2:A1.ent,3:A1.fre,4:A1.wis,5:A1.aus},t:T1v1},
 "1-1b":{p:{1:A1.kol,2:A1.ent,3:A1.fre,4:A1.wis2,5:A1.aus},t:T1v1},
 "1-1c":{p:{1:A1.ent,2:A1.fre,3:A1.wis2,4:A1.aus,5:A1.kol},t:T1v1},
 "1-2":{p:{1:["eigene Werkstatt gründen","открыть свою мастерскую","Jungunternehmer, die ihren eigenen Betrieb aufmachen","молодые предприниматели, которые открывают своё дело"],
  2:["Hilfsarbeiterin … Berufsausbildung machen","разнорабочая … получить профессию","Ungelernte … Aus- und Weiterbildungsmöglichkeiten","неквалифицированные … возможности обучения"],
  3:["nicht zwischen Familie und Arbeit entscheiden","не выбирать между семьёй и работой","Flexibilität und familienfreundliche Leistungen (Firmen-Kita)","гибкость и помощь семьям (детсад при фирме)"],
  4:["Fremdsprachen … freiberuflich arbeiten","языки … работать фрилансером","als Übersetzer … zu Hause … eigener Chef","переводчиком … из дома … сам себе начальник"],
  5:["betriebsbedingte Gründe … dagegen vorgehen","производственные причины … бороться","betriebsbedingte Beendigung … berechtigt zu kündigen","увольнение по производственным причинам … вправе уволить"]},
  t:{b:["Automobilindustrie … sichere Anstellungen","автопром … надёжная работа"],f:["Ungelernte … benachteiligt","неквалифицированные … в проигрыше"],g:["nach einer Kündigung gedemütigt","после увольнения чувствуешь себя униженным"]}},
 "1-3":{p:{1:["Schwangerschaft im Vorstellungsgespräch erwähnen","упоминать беременность на собеседовании","was Sie in einem Bewerbungsgespräch (sagen müssen)","что нужно говорить на собеседовании"],
  2:["im Internet einen Job finden","найти работу в интернете","Stellen im Internet … Jobangebote richtig filtern","вакансии в интернете … правильно фильтровать"],
  3:["in der Gastronomie selbstständig machen","открыть своё дело в гастрономии","angehender Gründer … Businessplan","начинающий основатель … бизнес-план"],
  4:["kranken Sohn mit ins Büro nehmen","взять больного сына в офис","Kinder am Arbeitsplatz betreuen … Zustimmung des Arbeitgebers","присмотр за детьми на работе … согласие работодателя"],
  5:["Jobchancen als Reiseverkehrskauffrau","шансы на работу в туризме","Tourismusbranche … Bewerbungen rückläufig","туротрасль … заявлений всё меньше"]},
  t:{a:["Freistellung, wenn ein Kind erkrankt","освобождение от работы, если ребёнок заболел"],c:["Stellenangebote online … für Unternehmen kostspielig","вакансии онлайн … дорого для фирм"],e:["Mutterschutz … nicht gekündigt","защита материнства … нельзя уволить"]}},
 "1-3b":{p:{1:["im Internet einen Job finden","найти работу в интернете","Stellenmarkt online … Jobangebote richtig filtern","рынок вакансий онлайн … правильно фильтровать"],
  2:["in der Gastronomie selbstständig machen","своё дело в гастрономии","angehender Gründer … Businessplan","начинающий основатель … бизнес-план"],
  3:["kranken Sohn mit ins Büro nehmen","взять больного сына в офис","kranke Kinder pflegen … kranke Personen müssen zu Hause bleiben","ухаживать за больными детьми … больные должны оставаться дома"],
  4:["Jobchancen als Reiseverkehrskauffrau","шансы в туризме","Tourismusbranche … offene Stellen","туротрасль … открытые вакансии"],
  5:["Schwangerschaft im Vorstellungsgespräch erwähnen","беременность на собеседовании","was Sie in einem Bewerbungsgespräch (sagen müssen)","что нужно говорить на собеседовании"]},
  t:{c:["Stellenangebote online … für Unternehmen kostspielig","вакансии онлайн … дорого для фирм"],e:["Mutterschutz … nicht gekündigt","защита материнства … нельзя уволить"],f:["Kinder mit zur Arbeit bringen, wenn Betreuung ausfällt","брать детей на работу, если присмотр сорвался (здоровых!)"]}},
 "1-4":{p:{1:["während des Studiums Berufserfahrung","опыт работы во время учёбы","Praktikum … Berufsalltag kennenlernen","практика … узнать рабочие будни"],
  2:["Familie … im europäischen Ausland arbeiten","семья … работать в другой стране Европы","Lebensmittelpunkt in ein anderes Land … Partner und Kinder","перенести жизнь в другую страну … партнёр и дети"],
  3:["Umweltschutz in Unternehmen","экология на предприятиях","klimafreundliche Energie und Müllvermeidung","чистая энергия и меньше мусора"],
  4:["Probleme mit Kollegen","проблемы с коллегами","von Chef und Mitarbeitern schikaniert, ausgegrenzt","шеф и коллеги придирались, исключали"],
  5:["Architektin … eigenes Büro eröffnen","архитектор … открыть своё бюро","Akademikerinnen … eigenes Unternehmen … Bauwesen","женщины с высшим образованием … своя фирма … строительство"]},
  t:{c:["regionale … Bioprodukte","региональные … экопродукты"],f:["abgebrochene Lehren … eigener Salon","брошенная учёба … свой салон"],g:["Immobilienfirma expandiert nach Europa","фирма недвижимости выходит в Европу"]}},
 "1-5":{p:{1:["nach dem Realschulabschluss … Beruf mit Perspektiven","после школы … профессия с перспективами","Handwerksberufe … jungen Leuten die besten Chancen","ремесленные профессии … лучшие шансы для молодёжи"],
  2:["bei einem neu gegründeten Unternehmen arbeiten","работать в новой фирме","junge Unternehmen … Jobmöglichkeiten","молодые фирмы … возможности работы"],
  3:["von Kollegen schlecht behandelt … sucht Hilfe","коллеги плохо обращаются … ищет помощи","Mobbing … Coaching-Programme","моббинг … программы помощи"],
  4:["ob sie Fortbildungen besuchen muss","обязана ли ходить на курсы","zur Teilnahme an Seminaren verpflichtet","обязаны посещать семинары"],
  5:["Informationen zur Meisterprüfung","информация об экзамене на мастера","Fortbildungen für Meisterprüfung anerkannt","курсы засчитываются для экзамена на мастера"]},
  t:{b:["Meisterprüfung … Handballbund","экзамен на мастера … гандбольный союз"],c:["Unternehmensgründungen rückläufig","основывают меньше фирм"],f:["gemobbt … Roman","моббинг … роман"]}},
 "1-6":{p:{1:["Verkäuferin … im Job aufsteigen","продавщица … расти по карьере","Erfahrene Mitarbeiter … berufliche Weiterentwicklung","опытные сотрудники … профессиональный рост"],
  2:["Computerkurse von zu Hause","компьютерные курсы из дома","Online-Kurse und Webinare am Computer","онлайн-курсы и вебинары на компьютере"],
  3:["eigene Beratungsagentur gründen","открыть своё агентство","Selbstständigkeit … Businessplan … Konkurrenzanalyse","самостоятельность … бизнес-план … анализ конкурентов"],
  4:["nach dem Arbeitsplatzverlust","после потери работы","Entlassung … schnell eine neue Stelle","увольнение … быстро новое место"],
  5:["Ausbildungsplatz in einer sicheren Branche","место обучения в надёжной отрасли","junge Menschen ausgebildet … krisenfest","обучают молодёжь … не боится кризисов"]},
  t:{d:["gekündigte Mitarbeiter … Tankstellenkette","уволенные сотрудники … сеть заправок"],f:["Computerkurse für Senioren","компьютерные курсы для пенсионеров"],g:["Mitarbeiter kündigen (selbst)","сотрудники увольняются сами"]}},
 "1-7":{p:{1:["Anregungen für seine Unterlagen","идеи для документов","Hobbys im Lebenslauf … überzeugende Bewerbung","хобби в резюме … убедительное заявление"],
  2:["arbeitet gerne … oft erschöpft","любит работать … часто вымотана","Daueranspannung … körperliche Symptome","постоянное напряжение … физические симптомы"],
  3:["vor dem Start im neuen Unternehmen nervös","нервничает перед стартом на новой работе","Anspannung ist ganz normal … Start im neuen Job","волнение — это нормально … старт на новой работе"],
  4:["niedriger Verdienst in ihrer Branche","низкие зарплаты в отрасли","in vielen Berufsfeldern … unterbezahlt","во многих профессиях … платят мало"],
  5:["Tipps für Homeoffice","советы для хоумофиса","Arbeit von zu Hause … Selbstdisziplin","работа из дома … самодисциплина"]},
  t:{a:["Arbeitsplatz … Möbel, Licht","рабочее место … мебель, свет"],d:["Körpersprache … am ersten Arbeitstag","язык тела … в первый рабочий день"],h:["ungleiche Bezahlung von Männern und Frauen","неравная оплата мужчин и женщин"]}},
 "1-8":{p:{1:["Grundkenntnisse in Spanisch","основы испанского","sprachliche Kompetenzen … von Englisch über Japanisch","языковые навыки … от английского до японского"],
  2:["Gehalt nicht branchenüblich","зарплата ниже отраслевой","Wie viel sollte man in seinem Beruf verdienen?","сколько должны платить в твоей профессии?"],
  3:["am Arbeitsplatz gemobbt","травят на работе","Kollegen machen anderen das Leben schwer","коллеги портят жизнь другим"],
  4:["im Ausland berufliche Erfahrungen","опыт работы за границей","in einem anderen Land … berufliche Möglichkeiten","в другой стране … профессиональные возможности"],
  5:["sich beruflich verändern","сменить профессию","nie zu spät, mit etwas Neuem zu beginnen","никогда не поздно начать новое"]},
  t:{a:["Arbeitskräfte aus dem Ausland gewinnen (für Arbeitgeber)","привлечь работников из-за рубежа (для работодателей)"],c:["Sprachkurse … Dienstreisen ins Ausland (für Firmen)","языковые курсы … командировки (для фирм)"],e:["Nehmen Sie Mobbing ernst! (für Chefs)","принимайте моббинг всерьёз (для начальников)"]}}
};

// ---------- Teil 2: подзаголовок текста, ловушка, переворот формулировки ----------
const SUB2 = {"2a-1":["Zugangskontrolle und Zeiterfassung","контроль доступа и учёт рабочего времени"],"2a-2":["Arbeitszeit (Gleitzeit)","рабочее время (скользящий график)"],"2a-2b":["Arbeitszeit (40 Stunden, Kernzeit)","рабочее время (40 часов, обязательное время)"],"2a-3":["Urlaub","отпуск"],"2a-4":["Regelungen am Arbeitsplatz","правила на рабочем месте"],"2a-5":["Betriebssport","спорт на предприятии"],"2a-6":["Einführungstag","день введения новичков"],"2a-7":["Essen in der Kantine","еда в столовой"],"2a-8":["Firmenorganigramm","структура фирмы"],"2b-1":["Arbeitsunfälle","несчастные случаи на работе"],"2b-2":["Wichtige Hinweise zum Datenschutz","важные указания по защите данных"],"2b-2b":["Wichtige Hinweise zum Datenschutz (neuer Text)","важные указания по защите данных (новый текст)"],"2b-3":["Rauchen","курение"],"2b-4":["Lebensarbeitszeitkonto","счёт рабочего времени на всю жизнь"],"2b-5":["Berichtsheft","дневник обучения"],"2b-6":["Datenschutz (Passwörter)","защита данных (пароли)"],"2b-7":["Arbeitsunfall und Berufsgenossenschaft","несчастный случай и профобъединение-страховщик"]};
// индекс самой опасной ловушки: ключ варианта → номер вопроса → индекс неверного варианта
const TRAP = {
 "2a-1":{7:2},"2a-2":{7:2},"2a-2b":{7:2},"2a-3":{7:0},"2a-4":{7:0},"2a-5":{7:1},"2a-6":{7:1},"2a-7":{7:2},"2a-8":{7:2},
 "2b-1":{9:2},"2b-2":{9:2},"2b-2b":{9:2},"2b-3":{9:1},"2b-4":{9:1},"2b-5":{9:2},"2b-6":{9:0},"2b-7":{9:2},
 "4-1":{14:2,15:0,16:0,17:1,18:0},"4-1b":{14:1,15:0,16:0,17:1,18:0},"4-2":{14:2,15:1,16:1,17:2,18:1},"4-2b":{14:1,15:2,16:0,17:1,18:0},
 "4-3":{14:0,15:0,16:0,17:0,18:2},"4-4":{14:2,15:1,16:2,17:0,18:0},"4-5":{14:2,15:1,16:2,17:1,18:1},"4-6":{14:2,15:1,16:1,17:1,18:2},
 "4-7":{14:1,15:0,16:2,17:2,18:1},"4-8":{14:1,15:1,16:0,17:1,18:0},"4-9":{14:0,15:0,16:1,17:1,18:0},
 "5-1":{19:1,20:0},"5-2":{19:1,20:0},"5-2b":{20:0},"5-3":{19:2,20:1},"5-4":{19:0,20:2},"5-5":{19:2,20:0},"5-6":{19:2,20:2},"5-7":{19:1,20:0},"5-8":{19:1,20:0},"5-9":{19:2,20:0}
};
const FLIP = {
 "2b-2":{8:"В новом тексте написано «jedes Jahr» (каждый год) — тогда ответ Richtig. Смотри в тексте: «drei Jahre» или «jedes Jahr»."},
 "2b-3":{8:"Бывает перевёрнуто: «… schließt E-Zigaretten ein» (включает) → Richtig. «aus» (исключает) → falsch."}
};

// ---------- Teil 3: тема, X, короткие якоря, одна ловушка ----------
const s31={g:["Kind krank im Urlaub","ребёнок заболел в отпуске"],c:["Kündigung gedroht","пригрозили увольнением"],l:["vergessen anzurufen","забыл позвонить"],k:["Krankschreibung nach drei Tagen?","больничный после трёх дней?"]};
const a31={a:["Arbeitsvertrag","трудовой договор"],b:["erst Abmahnung","сначала предупреждение"],c:["Abmahnung nicht notwendig","предупреждение не нужно"],d:["krankes Kind → Urlaub weg","больной ребёнок → отпуск пропал"],e:["Kind mit ins Büro","ребёнка — в офис"],f:["sofort zum Arzt","сразу к врачу"]};
const s35={m:["Umweg über die Kita — versichert?","крюк через детсад — застрахован?"],l:["keine Parkmöglichkeit","нет парковки"],p:["S-Bahn ausgefallen — Taxi?","S-Bahn отменили — такси?"],i:["Bus zu spät — früheren nehmen?","автобус опаздывает — ехать раньше?"]};
const a35={a:["Fürsorgepflicht, aber kein Platz","обязанность заботы, но мест нет"],b:["Taxigutschein der Bahn","талон на такси от Bahn"],c:["nur Personenschäden","платят только за людей"],d:["selbst verantwortlich für Pünktlichkeit","сам отвечаешь за пунктуальность"],e:["Toilette nicht versichert","в туалете не застрахован"],f:["Taxi nur, wenn billiger als Tageslohn","такси — если дешевле дневного заработка"]};
const S3 = {
 "3-1":{topic:["Krankheit, Krankmeldung","болезнь, больничный"],p:{10:s31.g,11:s31.c,12:s31.l,13:s31.k},a:a31,x:"Про угрозу увольнения из-за больного ребёнка никто не отвечает.",trap:["c","Karin: «Abmahnung nicht notwendig» (предупреждение не нужно) — то же слово, что у Marion, но про опоздания."]},
 "3-1b":{topic:["Krankheit, Krankmeldung","болезнь, больничный"],p:{10:s31.g,11:s31.c,12:s31.l,13:s31.k},a:a31,x:"Про угрозу увольнения из-за больного ребёнка никто не отвечает.",trap:["c","Karin: «Abmahnung nicht notwendig» — то же слово, что у Marion, но про опоздания."]},
 "3-1c":{topic:["Krankheit, Krankmeldung","болезнь, больничный"],p:{10:s31.c,11:s31.l,12:s31.k,13:s31.g},a:a31,x:"Про угрозу увольнения из-за больного ребёнка никто не отвечает.",trap:["c","Lina: «Abmahnung nicht notwendig» — то же слово, что у Gracia Maria, но про опоздания."]},
 "3-2":{topic:["Ausbildung","обучение профессии"],p:{10:["Krippe — pünktlich Feierabend, Chef droht","ясли — ухожу вовремя, шеф грозит"],11:["schwanger — Ausbildung abbrechen?","беременна — бросить обучение?"],12:["Ende 40 — noch Chancen?","под 50 — есть ли шансы?"],13:["unter 18 — kündigen?","нет 18 — уволиться?"]},
  a:{a:["nicht weniger als im Vertrag → sicher","не меньше, чем по договору → защищена"],b:["Zustimmung der Eltern","согласие родителей"],c:["nicht abbrechen, Finanzbereich","не бросай, финансы"],d:["warten, bis Kind größer","подожди, пока ребёнок подрастёт"],e:["schwanger: keine schwere Arbeit","беременным — без тяжёлой работы"],f:["Kind unterbringen, durchziehen","пристрой ребёнка и доучись"]},
  x:"Про шансы учиться в 50 лет никто не отвечает.",trap:["c","Jürgen: «Finanzbereich, Steuerberaterin» — похоже на Ханса-Петера, но совет «не бросай обучение» адресован другому."]},
 "3-3":{topic:["Teilzeit, Vollzeit, Samstag","неполный и полный день, суббота"],p:{10:["samstags ins Büro — keine Betreuung","в субботу в офис — детей не с кем"],11:["zurück in Vollzeit?","обратно на полный день?"],12:["drei Jahre Auszeit — Geld?","перерыв на 3 года — деньги?"],13:["Teilzeit — Angst um Karriere","неполный день — страх за карьеру"]},
  a:{a:["Familie wichtiger → Teilzeit","семья важнее → неполный день"],b:["gegen lange Ladenöffnung","против долгой работы магазинов"],c:["Anspruch auf Teilzeit nach 6 Monaten","право на неполный день через 6 мес."],d:["kein Anspruch auf Rückkehr","нет права вернуться"],e:["Samstag = normaler Werktag","суббота — обычный рабочий день"],f:["mehr Freizeit gönnen","позволь себе больше отдыха"]},
  x:"Про деньги на 3-летний перерыв никто не отвечает.",trap:["f","Gerhard: «mehr Freizeit gönnen» (больше отдыха) — похоже на ответ Мэнди, но про деньги он не говорит."]},
 "3-4":{topic:["Urlaub, Dienstplan","отпуск, график"],p:{10:["nur 25 Urlaubstage","только 25 дней отпуска"],11:["Dienstplan erst Ende der Vorwoche","график только в конце недели"],12:["genehmigten Urlaub streichen","отменить одобренный отпуск"],13:["Pflichtpraktikum + Samstag","обязательная практика + суббота"]},
  a:{a:["gesetzeskonform, Minimum 20","законно, минимум 20"],b:["keine gesetzliche Regelung, Chef fragen","закона нет, спроси шефа"],c:["Urlaub kann abgelehnt werden","отпуск могут не дать"],d:["Angestellte: keine 7 Tage am Stück","работники: не 7 дней подряд"],e:["fester freier Wochentag","постоянный свободный будний день"],f:["Chef darf nicht — zahlt die Kosten","шефу нельзя — платит расходы"]},
  x:"Про практикантов никто не отвечает.",trap:["d","Nico: «Samstag … keine sieben Tage am Stück» — про субботу, но для работников по найму, а не практикантов."]},
 "3-5":{topic:["Arbeitsweg","дорога на работу"],p:{10:s35.m,11:s35.l,12:s35.p,13:s35.i},a:a35,x:"Про крюк через детсад никто не отвечает.",trap:["b","Thilo: «Taxigutschein der Bahn» — тоже про такси, но не отвечает, обязан ли ты ехать."]},
 "3-5b":{topic:["Arbeitsweg","дорога на работу"],p:{10:s35.l,11:s35.p,12:s35.i,13:s35.m},a:a35,x:"Про крюк через детсад никто не отвечает.",trap:["b","Mallory: «Taxigutschein der Bahn» — тоже про такси, но не про обязанность."]},
 "3-6":{topic:["Arbeitszeit oder Freizeit?","рабочее время или личное?"],p:{10:["Uniform — im Hotel umziehen","униформа — переодеться в отеле"],11:["11 Stunden Zug, gelesen","11 часов в поезде, читал"],12:["Fortbildung am Wochenende","курс в выходные"],13:["Fahrrad — in der Firma umziehen","на велосипеде — переодеваюсь на работе"]},
  a:{a:["Sportkleidung umziehen = Privatsache","переодеться из спортивного — частное дело"],b:["Arbeitsweg = private Zeit","дорога — личное время"],c:["Bildungsurlaub 5 Tage","учебный отпуск 5 дней"],d:["Dienstkleidung veraltet","униформа устарела"],e:["selbst entschieden = privat","сам решил — частное дело"],f:["Roman = Freizeit","роман — свободное время"]},
  x:"Про униформу и переодевание в отеле никто не отвечает.",trap:["a","Andres: «umziehen = Privatsache» — тоже про переодевание, но про спортивную одежду, а не униформу."]},
 "3-7":{topic:["Rente","пенсия"],p:{10:["zwei Jahre früher in Rente?","на пенсию на 2 года раньше?"],11:["Teilzeit wegen Kindern — bestraft?","неполный день из-за детей — наказана?"],12:["zusammen mit Mann in Rente","на пенсию вместе с мужем"],13:["jung — jetzt vorsorgen","молодая — копить уже сейчас"]},
  a:{a:["Höchstrente schafft kaum jemand","макс. пенсию почти никто не получает"],b:["betriebliche Altersvorsorge","производственная пенсия"],c:["5 Jahre → Anspruch","5 лет стажа → право на пенсию"],d:["früher → Abschläge","раньше → вычеты"],e:["bis 67, außer 45 Beitragsjahre","до 67, кроме 45 лет взносов"],f:["jung: Leben genießen","молодой — наслаждайся"]},
  x:"Про «наказание» за годы с детьми прямо никто не отвечает.",trap:["c","Antje: «Teilzeit oder Vollzeit — egal» — похоже на Хеллу, но это про право на пенсию вообще."]},
 "3-8":{topic:["Elternzeit, Schwangerschaft","декрет, беременность"],p:{10:["ein Jahr oder drei?","год или три?"],11:["schwanger — Spätschicht bis 21 Uhr","беременна — смена до 21:00"],12:["Azubis — Elternzeit später?","ученики — декрет позже?"],13:["Elterngeld + arbeiten?","Elterngeld + работать?"]},
  a:{a:["nach der Geburt nicht arbeiten","после родов не работай"],b:["bis 3 Jahre, 14 Monate Geld","до 3 лет, 14 месяцев деньги"],c:["14 Monate aufteilen","14 месяцев делить"],d:["max. 30 Stunden","максимум 30 часов"],e:["Mutterschutz 6 Wochen vorher","защита материнства за 6 недель"],f:["nicht nach 22 Uhr","не после 22:00"]},
  x:"Про перенос декрета у учеников никто не отвечает.",trap:["c","Hanna: «14 Monate aufteilen» — похоже на Наталью, но не отвечает «1 год или 3»."]}
};

// ---------- Teil 4: повестка, какой вопрос к какому TOP, факт TOP 1, короткие якоря ----------
const G1=["Begrüßung und Genehmigung des letzten Protokolls","приветствие и утверждение прошлого протокола"],SO=["Sonstiges","разное"];
const P4 = {
 "4-1":{tops:[["Begrüßung und Genehmigung der Tagesordnungspunkte","приветствие и утверждение повестки"],["Probleme mit einem Zulieferer","проблемы с поставщиком"],["Zwischenstand Qualitätssicherung","промежуточные итоги контроля качества"],["Neue Überstundenregelung","новое правило о сверхурочных"],["Private Nutzung der Dienstwagen","частное использование служебных машин"],SO],q:{14:1,15:2,16:3,17:4,18:5},f1:["Nächste Sitzung: 24.09., einstimmig","следующее совещание 24.09, единогласно"],
  a:{14:["24.09. einstimmig festgelegt","24.09 назначено единогласно"],15:["günstigeren Zulieferer finden","найти поставщика подешевле"],16:["messbarer Erfolg","измеримый успех"],17:["hohes Auftragsvolumen","много заказов"],18:["privat gefahrene Kilometer","километры частных поездок"]}},
 "4-2":{tops:[G1,["Neue Marketingmaßnahmen","новые маркетинговые меры"],["Qualitätsmanagement","управление качеством"],["Anpassung der Pausenzeiten","изменение перерывов"],["Standorte der neuen Fahrradständer","места новых велопарковок"],SO],q:{14:2,15:3,16:4,17:5,18:6},f1:["Protokoll ohne Änderungen; MR geht früher → Reihenfolge geändert","протокол без изменений; MR уйдёт раньше → порядок пунктов изменён"],
  a:{14:["Budget 150.000 €","бюджет 150 000 €"],15:["Konzeptpapier im Vorfeld geschickt","заранее прислал концепцию"],16:["Mittagspause von 30 Minuten","обед — 30 минут"],17:["Lageplan an der Informationstafel","план территории — на доске"],18:["Mutterschutz → Frau Meier","декрет → фрау Майер"]}},
 "4-3":{tops:[G1,["Personal","персонал"],["Kundenbindung, Rabattaktion","удержание клиентов, скидки"],["Vorbereitungen der Messe","подготовка к ярмарке"],["Neujahrsfeier","новогодний праздник"],SO],q:{14:1,15:2,16:3,17:4,18:6},f1:["Protokoll vom 14.11. ohne Änderungen genehmigt","протокол от 14.11 утверждён без изменений"],
  a:{14:["Personalthemen","кадровые вопросы"],15:["hoher Krankenstand","много больных"],16:["Konzept in kleinerer Runde","концепцию — в узком кругу"],17:["Broschüren bereits im Druck","брошюры уже в печати"],18:["Küche komplett ausräumen","кухню полностью освободить"]}},
 "4-4":{tops:[["Begrüßung und Genehmigung des Protokolls der letzten Sitzung","приветствие и утверждение прошлого протокола"],["Neue Werbemaßnahmen","новые рекламные меры"],["Beschwerden über schlecht geputzte Büros","жалобы на плохую уборку"],["Fortbildung der Ersthelfer","повышение квалификации санинструкторов"],["Einführung eines Jobtickets","введение проездного"],SO],q:{14:2,15:3,16:4,17:5,18:6},f1:["Im letzten Protokoll Datum des Sommerfests korrigiert (19.07.)","в прошлом протоколе исправили дату летнего праздника (19.07)"],
  a:{14:["Verkaufszahlen zurückgegangen","продажи упали"],15:["gegen 9 Uhr noch nicht fertig","к 9 утра ещё не закончили"],16:["Teamleiter klären, wer teilnimmt","тимлиды выясняют, кто пойдёт"],17:["Antragsformulare in der Personalabteilung","бланки — в отделе кадров"],18:["Streik → Verzögerungen","забастовка → задержки"]}},
 "4-5":{tops:[G1,["Probleme bei der Warenauslieferung","проблемы с доставкой товара"],["Berichte","отчёты"],["Sanierung der Kantine","ремонт столовой"],["Neue Krankmeldungsregelung (vorgezogen!)","новое правило больничных (перенесено вперёд!)"],SO],q:{14:1,15:5,16:2,17:3,18:4},f1:["Protokoll vom 08.01. ohne Änderungen; TOP 5 wird vorgezogen","протокол от 08.01 без изменений; TOP 5 переносят вперёд"],
  a:{14:["muss die Sitzung früher verlassen","должна уйти раньше"],15:["ab dem ersten Krankheitstag","с первого дня болезни"],16:["Konzept zur Finanzierung","концепция финансирования"],17:["Engpass für den Moment behoben","нехватка пока устранена"],18:["Kantine 6–8 Wochen geschlossen","столовая закрыта 6–8 недель"]}},
 "4-6":{tops:[["Begrüßung und Eröffnung der Sitzung","приветствие и открытие совещания"],["Erste-Hilfe-Kurs","курс первой помощи"],["Homeoffice","работа из дома"],["Personelle Engpässe Buchhaltung","нехватка людей в бухгалтерии"],["Betriebsausflug","поездка коллективом"],SO],q:{14:1,15:2,16:3,17:4,18:5},f1:["Neue Kollegin Hilde Bruhns vorgestellt (seit 1. August)","представили новую коллегу Хильде Брунс (с 1 августа)"],
  a:{14:["seit dem 1. August in der Buchhaltung","с 1 августа в бухгалтерии"],15:["Rotes Kreuz","Красный Крест"],16:["Wunsch, von zu Hause zu arbeiten","желание работать из дома"],17:["weitere Stelle","ещё одна ставка"],18:["morgens 9 Uhr … Wanderung","в 9 утра … поход"]}},
 "4-7":{tops:[["Begrüßung und Tagesordnung","приветствие и повестка"],["Kosteneinsparungen","экономия расходов"],["Lagebericht Produktion","отчёт о производстве"],["Kündigung des Betriebsarztes","уход заводского врача"],["Betriebliche Altersvorsorge","производственная пенсия"],SO],q:{14:1,15:2,16:3,17:4,18:5},f1:["Alle Eingeladenen anwesend; keine Zusatzthemen → Tagesordnung genehmigt","все приглашённые на месте; доп. тем нет → повестка утверждена"],
  a:{14:["keine Zusatzthemen → genehmigt","доп. тем нет → утверждена"],15:["Empfang: Mitarbeiter flexibler eingesetzt","ресепшен: сотрудников используют гибче"],16:["weder zu hohe noch zu niedrige Lagermengen","ни слишком больших, ни малых запасов"],17:["eigene Praxis eröffnen","открыть свою практику"],18:["Personalabteilung — Termin","отдел кадров — по записи"]}},
 "4-8":{tops:[["Begrüßung und Genehmigung der Tagesordnungspunkte","приветствие и утверждение повестки"],["Marketingmaßnahmen","маркетинг"],["Berichte (Lärm)","отчёты (шум)"],["Erweiterte Überstundenregelung","расширенное правило о сверхурочных"],["Einführung Jobticket","введение проездного"],["Sonstiges (Fitnesscenter)","разное (фитнес-центр)"]],q:{14:1,15:2,16:4,17:5,18:6},f1:["Pünktlich eröffnet; nächste Sitzung 25.06.","открыли вовремя; следующее совещание 25.06"],
  a:{14:["pünktlich eröffnet","открыто вовремя"],15:["weiterer positiver Trend","дальнейший рост"],16:["erweiterte Regelung","расширенное правило"],17:["Parkplätze sehr angespannt","с парковкой очень тяжело"],18:["günstige Konditionen im Fitnesscenter","выгодные условия в фитнес-центре"]}},
 "4-9":{tops:[G1,["Stand des Projekts „Fertigungsanlage“","состояние проекта «производственная установка»"],["Berichte","отчёты"],["Neue Mitarbeiterinnen und Mitarbeiter","новые сотрудники"],["Update der Software","обновление программ"],["Sonstiges (Sommerfest)","разное (летний праздник)"]],q:{14:1,15:2,16:3,17:5,18:6},f1:["Protokoll vom 15.01. ohne Änderungen; Protokollantin Volha Schäfer","протокол от 15.01 без изменений; протоколистка Вольга Шефер"],
  a:{14:["Protokollantin: Volha Schäfer","протоколистка: Вольга Шефер"],15:["Firma aus Italien","фирма из Италии"],16:["20 Prozent mehr verkauft","продажи +20 %"],17:["Freitag ab 19 Uhr","в пятницу с 19 часов"],18:["Kunden und Lieferanten eingeladen","пригласят клиентов и поставщиков"]}}
};
P4["4-1b"]={...P4["4-1"]}; P4["4-2b"]={...P4["4-2"],a:{...P4["4-2"].a,15:["erste Vorschläge zugeschickt","разослал первые предложения"]}};

// ---------- Beschwerde 19–20: суть жалобы, «шеф ≠ клиент» ----------
const B5 = {
 "5-1":{e:["Putzdienst geht vor 9 Uhr — Kunde zahlt 3 Stunden","уборщики уходят до 9 — клиент платит за 3 часа"]},
 "5-2":{e:["Lampen nicht geliefert — Renovierung endet am Wochenende","лампы не привезли — ремонт заканчивается в выходные"]},
 "5-2b":{e:["Lampen fehlen (Lagerfehler) — Kundin will Entschädigung","ламп нет (ошибка склада) — клиентка хочет компенсацию"],chef:{19:"Компенсацию хочет клиентка, шеф её НЕ разрешал."}},
 "5-3":{e:["Farben falsch, Namen vertauscht — schon die 5. Korrektur","не те цвета, перепутаны имена — уже 5-я правка"],chef:{20:"«Nur gegen Aufpreis» (только за доплату) — это решение агентства/шефа, не клиента."}},
 "5-4":{e:["Spülmaschine undicht — Parkett beschädigt","посудомойка протекла — паркет испорчен"]},
 "5-5":{e:["Umzug: zu spät, zu dritt, Möbel nicht aufgebaut, Schäden","переезд: опоздали, пришли втроём, мебель не собрана, ущерб"]},
 "5-6":{e:["Kopierer: Papierstaus, Ausschreibung verpasst","копир заминает бумагу, тендер упущен"],chef:{20:"Клиент требует новое устройство, а фирма (шеф) — оплату счетов."}},
 "5-7":{e:["Rechnung falsch: 200 statt 100 Pinsel, rote statt grüne Farbe, kein Rabatt","счёт неверный: 200 кистей вместо 100, красная краска вместо зелёной, нет скидки"]},
 "5-8":{e:["Hosen verschmutzt (60 % Rabatt), nur 50 von 100 T-Shirts","брюки испачканы (просит 60 %), футболок 50 из 100"]},
 "5-9":{e:["Exotische Pflanzen statt regionaler — Besucher beschweren sich","экзотические растения вместо местных — посетители жалуются"]}
};

// ---------- Задания БА: задача шефа и письмо клиента (** = главное) ----------
const BAC = {
 "5-1":{t:["Putzdienst / Reinigung","служба уборки"],chef:[
  ["Ich verstehe den Ärger von Herrn Lassner. Bitte sprich mal mit unseren Leuten und **kläre, was da los ist**, und antworte dann Herrn Lassner.","Я понимаю раздражение господина Ласснера. Поговори с нашими людьми, **выясни, что случилось**, и ответь ему."],
  ["Es ist ganz wichtig, dass du ihm **zusagst, dass so etwas nie wieder vorkommen wird**. Gib ihm auch einen **Rabatt auf die nächste Rechnung in Höhe von 20 %**.","Очень важно **пообещать, что такое больше не повторится**. Дай ему также **скидку 20 % на следующий счёт**."],
  ["Wir dürfen die Firma mit diesem **großen Auftrag** keinesfalls als Kunden verlieren.","Мы ни в коем случае не должны потерять этого клиента с **большим заказом**."]],
  kunde:[
  ["Wir haben einen Vertrag mit Ihrer Firma für die Reinigung unserer Büroräume. Im Vertrag sind **täglich 3 Stunden**, und zwar **von 6.00 Uhr bis 9.00 Uhr**, festgelegt.","У нас договор на уборку офисов. В договоре — **3 часа в день, с 6:00 до 9:00**."],
  ["In den letzten zwei Wochen war unsere Sekretärin einige Male **vor 9 Uhr im Büro, von Ihrem Putzdienst war aber niemand zu sehen**.","Последние две недели наша секретарша несколько раз была в офисе **до 9, а вашей службы уборки уже не было**."],
  ["Wenn wir **3 Stunden bezahlen**, erwarten wir, dass Ihr Personal drei Stunden bei uns arbeitet.","Если мы **платим за 3 часа**, ожидаем, что ваши люди работают 3 часа."],
  ["Ich bitte um **umgehende Stellungnahme** und die **Angleichung der Rechnung an die tatsächlich geleisteten Arbeitsstunden**.","Прошу **немедленного ответа** и **пересчёта счёта по фактически отработанным часам**."]]},
 "5-2":{t:["Tischlampe","настольная лампа"],chef:[
  ["Sie hat ihre bestellten **Tischlampen nicht bekommen**. Bitte antworten Sie Frau Berger und **erklären Sie ihr, warum wir im Moment Lieferschwierigkeiten haben**.","Она **не получила заказанные лампы**. Ответьте фрау Бергер и **объясните, почему у нас сейчас трудности с поставками**."],
  ["Versuchen Sie auch, sie davon zu überzeugen, **noch bis nächste Woche zu warten** und den Auftrag **nicht zu stornieren**.","Постарайтесь убедить её **подождать до следующей недели** и **не отменять заказ**."],
  ["Bieten Sie ihr außerdem ein **ähnliches Modell an, das wir auf Lager haben**.","Кроме того, предложите ей **похожую модель со склада**."]],
  kunde:[
  ["Vergangene Woche habe ich **25 Tischlampen** bestellt. Mir wurde zugesagt, dass die Lampen **noch diese Woche geliefert werden**, aber jetzt ist schon Freitagnachmittag und sie sind **noch immer nicht eingetroffen**.","На прошлой неделе я заказала **25 ламп**. Мне обещали доставку **ещё на этой неделе**, а уже пятница, и их **всё ещё нет**."],
  ["Das ist ärgerlich, da wir **am Wochenende unsere Renovierungsarbeiten beenden** und **am Montag** den Bürobetrieb wieder aufnehmen wollen.","Это досадно: мы **в выходные заканчиваем ремонт** и **в понедельник** снова открываем офис."],
  ["Ich habe mehrfach versucht, Sie anzurufen, aber **ich wurde nicht zurückgerufen**.","Я много раз звонила, но **мне не перезвонили**."],
  ["Wenn Ihre Lampen **bis Montagmittag, 13:00 Uhr**, nicht da sind, **werde ich die Bestellung stornieren**.","Если лампы не придут **до понедельника, 13:00**, **я отменю заказ**."]]},
 "5-2b":{t:["Tischlampe — 09.2026","настольная лампа — версия 09.2026"],chef:[
  ["Bitte antworten Sie Frau Lutz und erklären Sie ihr, dass **im Lager ein Fehler passiert ist** und die Bestellung **an einen anderen Kunden geliefert wurde**.","Ответьте фрау Лутц и объясните, что **на складе произошла ошибка** и заказ **отправили другому клиенту**."],
  ["Versuchen Sie, sie zu überzeugen, **noch drei Tage zu warten**, bis die Bestellung vom anderen Kunden eingeht.","Убедите её **подождать ещё три дня**, пока заказ не вернётся от того клиента."],
  ["Bieten Sie ihr außerdem ein **ähnliches Modell aus dem Lager** an.","Предложите также **похожую модель со склада**."]],
  kunde:[
  ["Ich habe **15 Tischlampen** bestellt. Sie haben geantwortet, dass die Lampen **innerhalb von zwei Tagen** geliefert werden, aber sie sind **bis jetzt nicht angekommen**.","Я заказала **15 ламп**. Вы ответили, что доставите их **в течение двух дней**, но их **до сих пор нет**."],
  ["Wir beenden **am Wochenende die Renovierung** und wollen **am Montag** wieder arbeiten.","Мы **в выходные заканчиваем ремонт** и **в понедельник** снова работаем."],
  ["Ich **erwarte von Ihnen eine Entschädigung** für die Verzögerung.","Я **ожидаю компенсацию** за задержку."],
  ["Wenn die Lampen **bis morgen Mittag, 12:00 Uhr**, nicht da sind, **storniere ich die Bestellung**.","Если ламп не будет **до завтра, 12:00**, **я отменю заказ**."]]},
 "5-3":{t:["Website","сайт"],chef:[
  ["**Die vertauschten Namen sind unser Fehler** und die verbessern wir auch. Bitte bestätigen Sie dem Kunden das.","**Перепутанные имена — наша ошибка**, их исправим. Подтвердите это клиенту."],
  ["Das ist schon **das fünfte Mal**, dass er Korrekturwünsche hat, obwohl wir uns **immer an die Vorgaben gehalten** haben.","Это уже **пятый раз**, когда он просит правки, хотя мы **всегда соблюдали указания**."],
  ["Wenn wir das noch machen sollen, geht das **nur gegen zusätzliche Bezahlung: 200 (300) € extra**. Lassen Sie sich von ihm **sein Okay geben**.","Если ещё переделывать — **только за доплату: 200 (300) €**. Получите от него **согласие**."]],
  kunde:[
  ["Ihre Agentur hat die Vorgaben **an zwei Stellen nicht umgesetzt**:","Ваше агентство **в двух местах не выполнило указания**:"],
  ["Zum einen sollte das **Farbschema grau-orange** sein — gewählt wurde aber **Blau statt Grau**.","Во-первых, **цвета должны быть серо-оранжевые**, а выбран **синий вместо серого**."],
  ["Zum anderen sind auf der Seite mit den Ansprechpartnern **die Namen einiger Mitarbeiter vertauscht**.","Во-вторых, на странице контактов **перепутаны имена сотрудников**."],
  ["Könnten Sie diese beiden Punkte **bis Anfang nächster Woche** nachbessern?","Исправьте эти два пункта **до начала следующей недели**."]]},
 "5-4":{t:["Spülmaschine","посудомоечная машина"],chef:[
  ["Organisieren Sie bitte **so schnell wie möglich einen Techniker**, der sich die Spülmaschine ansieht.","Организуйте **как можно скорее техника**, чтобы посмотрел машину."],
  ["**Entschuldigen Sie sich** und sagen Sie zu, dass wir **seine Forderungen prüfen werden**.","**Извинитесь** и пообещайте, что мы **рассмотрим его требования**."],
  ["Teilen Sie vorsorglich mit, dass die Reparatur **eventuell nicht sofort** durchgeführt werden kann, **falls wir Ersatzteile bestellen müssen**.","Предупредите, что ремонт, **возможно, не сразу**, **если придётся заказывать запчасти**."]],
  kunde:[
  ["Vor einer Woche haben wir eine Spülmaschine gekauft. Leider ist sie **bereits defekt**: **Beim Spülen ist Wasser ausgelaufen** und nun ist **unser Parkett beschädigt**.","Неделю назад купили посудомойку. Она **уже сломалась**: **при мойке вытекла вода**, и **паркет повреждён**."],
  ["Bitte schicken Sie **umgehend einen Techniker**. Wir brauchen die Spülmaschine **spätestens übermorgen** (großes Meeting).","Пришлите **немедленно техника**. Машина нужна **не позже послезавтра** (большое совещание)."],
  ["Wir müssen **einen Teil des Parketts austauschen**. Die **Kosten** werden wir Ihnen **in Rechnung stellen**.","Нам нужно **заменить часть паркета**. **Расходы выставим вам счётом**."],
  ["Bitte schicken Sie mir einen **Terminvorschlag** und eine **Bestätigung der Kostenübernahme**.","Пришлите **дату ремонта** и **подтверждение, что берёте расходы на себя**."]]},
 "5-5":{t:["Umzug","переезд"],chef:[
  ["Bitte schreiben Sie Herrn Zaun und **erklären Sie ihm, warum es zu den Fehlern gekommen ist**.","Напишите господину Цауну и **объясните, почему произошли ошибки**."],
  ["Sagen Sie ihm zu, dass **am Mittwochmorgen pünktlich zwei Männer** da sein werden, die alles fertig machen.","Пообещайте, что **в среду утром вовремя придут двое** и всё доделают."],
  ["Natürlich **übernehmen wir die Verantwortung für die Schäden**. Die Firma hat uns **das erste Mal gebucht**.","Конечно, **берём ответственность за ущерб**. Фирма заказала нас **впервые**."]],
  kunde:[
  ["Unser Büro ist **von Hanau nach Frankfurt** umgezogen. Wir waren mit Ihrem Service **überhaupt nicht zufrieden**.","Наш офис переехал **из Ханау во Франкфурт**. Мы **совсем недовольны** сервисом."],
  ["Ihre Mitarbeiter kamen **eine halbe Stunde zu spät** und **nur zu dritt statt zu viert**.","Ваши сотрудники **опоздали на полчаса** и пришли **втроём вместо четверых**."],
  ["**Noch nicht alle Möbel aufgebaut.** Bitte schicken Sie **am Mittwochmorgen noch zwei Personen**.","**Не вся мебель собрана.** Пришлите **в среду утром ещё двоих**."],
  ["**Glasplatten sind zu Bruch gegangen** und **Schränke verkratzt**. Ich gehe davon aus, dass Ihre Firma **die Kosten übernimmt**.","**Разбиты стеклянные полки**, **поцарапаны шкафы**. Рассчитываю, что вы **оплатите ущерб**."]]},
 "5-6":{t:["Der Drucker","принтер"],chef:[
  ["Laut unserem Techniker lag der Fehler **erneut an der falschen Bedienung des Geräts**.","По словам нашего техника, ошибка **снова из-за неправильного обращения с устройством**."],
  ["Weise ihn höflich darauf hin, dass **die Lösung des Problems nicht in unserer Verantwortung liegt**.","Вежливо укажи, что **решение проблемы — не наша ответственность**."],
  ["Gerne kommt noch einmal ein Techniker und **weist die Mitarbeiter kostenfrei in die Bedienung ein**. **Die Kosten für die Überprüfung bleiben bei der Mova GmbH.**","Техник охотно придёт ещё раз и **бесплатно проинструктирует сотрудников**. **Расходы на проверки остаются за Mova GmbH.**"]],
  kunde:[
  ["Unser **fast neues Druck- und Kopiergerät** wurde **zum dritten Mal in zwei Wochen** geprüft, da immer wieder **Papierstaus** aufgetreten sind.","Наше **почти новое печатно-копировальное устройство** проверяли **третий раз за две недели**, бумага всё время **застревает**."],
  ["Deshalb konnten wir Unterlagen nicht rechtzeitig einreichen und haben **eine wichtige Ausschreibung verpasst**.","Из-за этого не успели подать документы и **упустили важный тендер**."],
  ["Wir fordern Sie auf, uns **umgehend auf Ihre Kosten ein anderes Gerät zu liefern**.","Требуем **немедленно и за ваш счёт прислать другое устройство**."],
  ["Die **Rechnungen für die drei Technikereinsätze werden wir nicht bezahlen**.","**Счета за три визита техника мы не оплатим**."]]},
 "5-7":{t:["Die falsche Rechnung","неверный счёт"],chef:[
  ["Die Firma ist ein **langjähriger Kunde**. Wir können es uns nicht leisten, ihn zu verlieren.","Это **давний клиент**. Мы не можем его потерять."],
  ["Schreiben Sie ihm von **unserem Computerproblem und wie wir es gelöst haben**.","Напишите о **нашей компьютерной проблеме и как мы её решили**."],
  ["Natürlich **bekommt er den Rabatt wie gewohnt**.","Конечно, **скидку он получит, как обычно**."]],
  kunde:[
  ["Wir sind **mit allen Artikeln absolut zufrieden**. Aber **die Rechnung beinhaltet Unstimmigkeiten**:","Товаром **полностью довольны**. Но **в счёте ошибки**:"],
  ["Statt **100 Pinsel** wurden **200** berechnet. Außerdem wurde **rote Farbe** berechnet — bestellt war **grüne**, die **billiger** ist.","Вместо **100 кистей** посчитали **200**. И посчитали **красную краску**, а заказана **зелёная — она дешевле**."],
  ["Unser **üblicher Rabatt von 10 %** wurde **nicht gewährt**.","Наша **обычная скидка 10 % не учтена**."],
  ["Wir bitten um **Berichtigung der Rechnung** und erneute Zusendung.","Просим **исправить счёт** и прислать снова."]]},
 "5-8":{t:["Die mangelhafte Lieferung","поставка с браком"],chef:[
  ["**Entschuldigen Sie sich für die verschmutzte Ware.**","**Извинитесь за испачканный товар.**"],
  ["Der geforderte **Rabatt von 60 % ist unverschämt**. **Bieten Sie ihm eine andere Lösung an.**","Требуемая **скидка 60 % — это наглость**. **Предложите другое решение.**"],
  ["Die **Nachlieferung der T-Shirts** ist wegen unserer **Mitarbeitersituation erst bis zum 12.05.** möglich. **Erklären Sie den Grund.**","**Допоставка футболок** из-за **ситуации с персоналом — только к 12.05**. **Объясните причину.**"]],
  kunde:[
  ["Erstens wurden die **Verpackungen der Hosen** beim Transport **beschädigt**, sodass der **Inhalt verschmutzt** ist. Wir halten einen **Preisnachlass von 60 %** für angemessen.","Во-первых, **упаковка брюк повреждена** при перевозке, **брюки испачканы**. Считаем справедливой **скидку 60 %**."],
  ["Zweitens wurde von den **T-Shirts** statt **100 Stück nur die Hälfte** geliefert.","Во-вторых, **футболок** пришла **только половина из 100**."],
  ["Wir bitten um **Nachlieferung der fehlenden Stückzahl auf Ihre Kosten spätestens bis zum 10.05.**","Просим **допоставить недостающее за ваш счёт не позже 10.05**."]]},
 "5-9":{t:["Pflanzenlieferung","поставка растений"],chef:[
  ["Bitte antworten Sie der Kundin höflich und **machen Sie Vorschläge für die weitere Zusammenarbeit**.","Вежливо ответьте клиентке и **предложите варианты дальнейшего сотрудничества**."],
  ["Wir schätzen Frau Talheim als **langjährige Kundin**.","Мы ценим фрау Тальхайм как **давнюю клиентку**."],
  ["Teilen Sie ihr auch mit, **was wir ihr als Entschädigung anbieten**.","Сообщите также, **что мы предлагаем как компенсацию**."]],
  kunde:[
  ["Das Thema der Ausstellung war **„Nachhaltigkeit … – Lokal und Regional“**. Sie haben aber **aus dem Ausland importierte exotische Pflanzen** platziert.","Тема выставки — **«устойчивость … местное и региональное»**. А вы поставили **экзотические растения из-за рубежа**."],
  ["Das hat zu **Beschwerden der Besucher** geführt.","Это вызвало **жалобы посетителей**."],
  ["Die Sträuße für den **Umweltpreis** waren **mit Orchideen** bestückt. Wir mussten **kurzfristig Ersatz von einem Aussteller** besorgen.","Букеты для **экологической премии** были **с орхидеями**. Пришлось **срочно брать замену у экспонента**."],
  ["Wir bitten Sie, **diese zusätzlichen Kosten zu ersetzen**, und **erwarten Ihre Vorschläge**.","Просим **возместить эти расходы** и **ждём ваших предложений**."]]}
};
