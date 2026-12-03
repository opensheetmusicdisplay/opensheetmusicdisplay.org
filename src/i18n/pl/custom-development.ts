/**
 * The custom development page, its thank-you page and the "hire us" block in polski (original:
 * src/i18n/en/custom-development.ts). AI draft, native review pending. The form's option
 * `value`s are what the form sends: only the labels are translated.
 */
import type en from '../en/custom-development';

export default {
  "seoTitle": "Oprogramowanie na zamówienie: zespół OSMD",
  "title": "Oprogramowanie na zamówienie",
  "description": "Zespół OpenSheetMusicDisplay buduje to, czego OSMD jeszcze nie umie: funkcje notacji, integracje, szybkość, aplikacje mobilne, odtwarzanie, ocena gry przy ćwiczeniu.",
  "kicker": "Oprogramowanie na zamówienie",
  "h1": "Utrzymujemy OSMD. Zleć nam to, czego jeszcze nie potrafi.",
  "lead": "Większość firm, które do nas piszą, już używa OSMD i natrafiła na przeszkodę: przypadek brzegowy w notacji, partyturę, która renderuje się za wolno, funkcję, której nikt jeszcze nie zbudował. Jesteśmy firmą {company} z Wiednia, zespołem stojącym za OSMD od 2016 roku, a praca na bazie OSMD to nasze codzienne zajęcie.",
  "cta": "Opowiedz nam o swoim projekcie",
  "offers": {
    "h2": "Co budujemy dla firm",
    "items": [
      {
        "title": "Funkcje, których brakuje w OSMD",
        "text": "Element notacji, reguła układu, eksport, którego potrzebuje twój produkt. Budujemy to we własnym kodzie OSMD, a gdy przydaje się wszystkim, trafia do samego OSMD, więc nie musisz utrzymywać załatanej kopii."
      },
      {
        "title": "Integracje",
        "text": "OSMD w twojej aplikacji React, Vue lub Angular, w komponencie webowym albo na serwerze, który renderuje obrazy w Node.js bez przeglądarki. Dopasowujemy je do twoich danych, twojego układu strony i urządzeń twoich użytkowników."
      },
      {
        "title": "Wydajność",
        "text": "Profilujemy twoje prawdziwe partytury i naprawiamy to, co działa wolno. Niedawna poprawka w publicznym OSMD: ukrywanie i pokazywanie wszystkich 2945 nut partytury testowej w przeglądarce Firefox skróciło się z 5,2 sekundy do 10 milisekund ({link})."
      },
      {
        "title": "Aplikacje mobilne",
        "text": "Aplikacje na iOS i Android, w których nuty są najważniejsze. Własne wydajemy od 2015 roku, a OSMD Native, część wersji dla sponsorów, przenosi OSMD do projektów React Native, iOS i Android."
      },
      {
        "title": "Odtwarzanie",
        "text": "Odtwarzacz audio w OSMD Extended, wersji dla sponsorów, gra partyturę, za którą podąża kursor, i eksportuje pliki WAV i MP3. Dopasowujemy go do twoich brzmień i twojego interfejsu."
      },
      {
        "title": "Informacja zwrotna podczas ćwiczeń",
        "text": "Aplikacja, która słucha, gdy ktoś gra, i porównuje każdą nutę z partyturą, którą ma przed sobą, pod względem wysokości dźwięku i czasu. Porównuje grę z istniejącym plikiem MusicXML; nie tworzy nut z nagrania."
      }
    ],
    "linkLabel": "pull request #1879"
  },
  "cases": {
    "h2": "Cztery projekty, które zbudowaliśmy",
    "intro": "To, co zbudowaliśmy dla czterech naszych klientów, opisujemy poniżej.",
    "factsLabel": "W liczbach",
    "items": [
      {
        "label": "Dla OKTAV, serwisu z nutami cyfrowymi",
        "title": "Łatwiejsze wersje katalogu fortepianowego dla początkujących, pisane przez agenta AI",
        "text": "Serwis chciał łatwiejszych wersji swoich utworów fortepianowych bez ręcznego opracowywania każdego z nich. Zbudowaliśmy agenta AI, który czyta partyturę MusicXML i pisze prostszą, takt po takcie: melodia zostaje, harmonia podąża za oryginałem, a reguły serwisu dla utworów dla początkujących są zachowane, na przykład tonacje z małą liczbą znaków przykluczowych, żadnych grup niemiarowych i najwyżej trzy dźwięki naraz w jednej ręce. Redaktor może wkroczyć w trakcie pracy agenta. OSMD pokazuje oryginał i prostszą wersję obok siebie i odtwarza obie.",
        "facts": ["36 narzędzi MusicXML, z których korzysta agent", "11 kontroli, przez które przechodzi każdy wynik przed eksportem", "228 testów automatycznych"]
      },
      {
        "label": "Dla MyGroove, aplikacji do nauki muzyki",
        "title": "Informacja zwrotna o tym, co grają uczniowie, na sześciu instrumentach",
        "text": "Uczniowie grają z nut, a aplikacja pokazuje im, które dźwięki zagrali dobrze. Od 2022 roku budujemy rozpoznawanie, które za tym stoi: słucha instrumentów klawiszowych, perkusji, gitary basowej, gitary, głosu i instrumentów perkusyjnych i porównuje to, co słyszy, z partyturą, nuta po nucie. Dla perkusji, instrumentów perkusyjnych i gitary wytrenowaliśmy własne modele, a w 2025 roku dodaliśmy flamy.",
        "facts": ["6 instrumentów", "Od 2022 roku", "Własne modele dla perkusji, instrumentów perkusyjnych i gitary"]
      },
      {
        "label": "Dla Parsons Music, firmy muzycznej z Hongkongu",
        "title": "Jianpu z tego samego pliku MusicXML",
        "text": "Klient potrzebował jianpu, czyli cyfrowego zapisu nutowego, z tych samych plików MusicXML, z których powstaje u niego zapis na pięciolinii. Wbudowaliśmy to w OSMD: cyfry dla stopni skali, kropki dla oktawy, podkreślenia dla ósemek i szesnastek, tonacja zapisana jako „1 = C”, artykulacja nad cyframi i odtwarzanie przez odtwarzacz audio dla sponsorów. To część OSMD Extended, więc ma to też każdy sponsor.",
        "facts": ["W OSMD Extended od 2024 roku", "34 partytury testowe do sprawdzania składu"]
      },
      {
        "label": "Dla MARSCHPAT, systemu cyfrowych nut dla orkiestr dętych",
        "title": "Głosy orkiestry dętej na czytnikach E-Ink",
        "text": "MARSCHPAT zarządza nutami orkiestry i pokazuje każdemu muzykowi jego głos na czytniku E-Ink, tablecie lub telefonie. W 2020 roku zbudowaliśmy do tego renderowanie: układ dostosowany do muzyki na orkiestrę dętą oraz zamianę MusicXML w gotowe obrazy dla czytników E-Ink różnej wielkości, a także dla telefonów i tabletów, z każdym głosem dopasowanym do ekranu, na którym się wyświetlał. Dostroiliśmy też odtwarzanie do muzyki na orkiestrę dętą, jej artykulacji i brzmień, żeby dyrygent i muzycy mogli posłuchać utworu, kiedy go przygotowywali."
      }
    ]
  },
  "process": {
    "h2": "Jak przebiega projekt",
    "steps": [
      {
        "title": "Piszesz do nas",
        "text": "Wystarczy kilka zdań: co budujesz, gdzie OSMD nie wystarcza, jaki masz harmonogram. Odpowiadamy w ciągu dwóch dni roboczych."
      },
      {
        "title": "Rozmowa z programistami",
        "text": "Rozmawiasz z ludźmi, którzy piszą OSMD, a nie z działem sprzedaży. Razem przeglądamy twoje partytury i twój kod."
      },
      {
        "title": "Zakres i wycena na piśmie",
        "text": "Z podziałem na etapy, każdy z własnym rezultatem, więc możesz zakończyć współpracę po każdym z nich."
      }
    ]
  },
  "form": {
    "h2": "Opowiedz nam o swoim projekcie",
    "promise": "Odpowiadamy w ciągu dwóch dni roboczych, e-mailem.",
    "orEmail": "Wolisz e-mail? Napisz na {email}.",
    "closed": "Formularz jeszcze nie działa. Do tego czasu napisz na {email}: odpowiadamy w ciągu dwóch dni roboczych.",
    "noscript": "Ten formularz potrzebuje języka JavaScript do ochrony przed spamem. Bez niego napisz na {email}.",
    "required": "Wszystkie pola są wymagane, chyba że oznaczono je jako opcjonalne.",
    "firstName": "Imię",
    "lastName": "Nazwisko",
    "email": "E-mail",
    "confirmEmail": "Powtórz e-mail",
    "message": "Co chcesz zbudować?",
    "messageHint": "Co robi twój produkt, gdzie OSMD nie wystarcza, partytura, która to pokazuje (wystarczy link). Do 5000 znaków.",
    "optional": "(opcjonalnie)",
    "choose": "Wybierz",
    "projectType": "Rodzaj projektu",
    "projectTypes": [
      { "value": "feature", "label": "Funkcja, której brakuje w OSMD" },
      { "value": "integration", "label": "Integracja z naszym produktem" },
      { "value": "performance", "label": "Wydajność" },
      { "value": "mobile", "label": "Aplikacja mobilna" },
      { "value": "playback", "label": "Odtwarzanie lub eksport audio" },
      { "value": "practice", "label": "Informacja zwrotna podczas ćwiczeń" },
      { "value": "other", "label": "Coś innego" }
    ],
    "timeline": "Termin",
    "timelines": [
      { "value": "asap", "label": "Jak najszybciej" },
      { "value": "quarter", "label": "W ciągu trzech miesięcy" },
      { "value": "later", "label": "Później" },
      { "value": "unsure", "label": "Jeszcze nieustalony" }
    ],
    "spamCheck": "Ochrona przed spamem (Cloudflare Turnstile)",
    "spamCheckFailed": "Nie udało się uruchomić ochrony przed spamem, więc tego formularza nie da się wysłać. Przyczyną może być bloker treści: zezwól na challenges.cloudflare.com i odśwież stronę albo napisz na {email}.",
    "send": "Wyślij",
    "sendWaits": "Przycisk „Wyślij” zadziała, gdy ochrona przed spamem powyżej pokaże ptaszka.",
    "privacy": "To, co wysyłasz, wykorzystujemy wyłącznie do odpowiedzi. Więcej w {link}.",
    "privacyLink": "polityce prywatności",
    "restored": "Wpisane dane nadal są w formularzu.",
    "errors": {
      "turnstile": "Nic nie zostało wysłane: ochrona przed spamem jeszcze nie skończyła sprawdzania. Poczekaj, aż pokaże ptaszka, i kliknij „Wyślij” ponownie.",
      "1": "Nic nie zostało wysłane: wymagane pole było puste, adres e-mail wygląda na niepełny, wiadomość ma ponad 5000 znaków albo ochrona przed spamem ją odrzuciła. Sprawdź formularz i wyślij go ponownie.",
      "mismatch": "Nic nie zostało wysłane: podane adresy e-mail się różnią. Sprawdź je i wyślij ponownie.",
      "rate": "Nic nie zostało wysłane: w ciągu ostatnich dziesięciu minut dostaliśmy z twojego połączenia pięć wiadomości. Spróbuj ponownie za dziesięć minut albo napisz na {email}."
    }
  },
  "sent": {
    "title": "Wiadomość wysłana",
    "description": "Dziękujemy za wiadomość o twoim projekcie. Odpowiadamy w ciągu dwóch dni roboczych, e-mailem.",
    "h1": "Dziękujemy, mamy twoją wiadomość.",
    "text": "Odpowiemy w ciągu dwóch dni roboczych, e-mailem. Tymczasem zobacz, {link}.",
    "link": "co inni zbudowali na OSMD"
  },
  "hireUs": {
    "h2": "OSMD ma potrafić więcej? To my się nim opiekujemy.",
    "text": "Jesteśmy zespołem stojącym za OSMD. Firmy zlecają nam funkcje, których brakuje w OSMD, integracje, aplikacje mobilne i informację zwrotną podczas ćwiczeń.",
    "cta": "Napisz, czego potrzebujesz"
  }
} satisfies typeof en;

/** The version of the English file this translation was made from (npm run i18n:stamp). */
export const sourceHash = '0448874283b7';
