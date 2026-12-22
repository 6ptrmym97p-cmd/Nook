/* Camping rules per country, with sources. Rules with a "key" use the translated catalogue;
   others carry English and Dutch text. Checked against the linked sources in November and December 2026. */
window.NOOK_COUNTRY_RULES = {
 "checked": "2026-11",
 "countries": {
  "NL": {
   "status": "permission",
   "rule": {
    "key": "Get permission, stay with a host or use a designated site."
   },
   "sources": [
    {
     "name": "Staatsbosbeheer",
     "url": "https://www.staatsbosbeheer.nl/wat-we-doen/nieuws/2020/05/sluiten-paalkampeerterreinen"
    }
   ],
   "guides": [
    "regio-utrecht"
   ],
   "routes": [
    {
     "name": "Nederland Fietsland",
     "url": "https://www.nederlandfietsland.nl/lf-routes/",
     "meta": [
      "LF routes",
      "Direct download"
     ]
    }
   ]
  },
  "BE": {
   "status": "designated",
   "rule": {
    "key": "Bivouac zone, terrain or permission."
   },
   "sources": [
    {
     "name": "Natuur en Bos",
     "url": "https://natuurenbos.be/activiteiten/bivakzone"
    }
   ],
   "guides": [
    "regio-belgium-bivouac"
   ],
   "routes": [
    {
     "name": "Visit Flanders",
     "url": "https://www.visitflanders.com/en/discover-flanders/most-beautiful-cycle-routes",
     "meta": [
      "Icon routes",
      "Planner"
     ]
    }
   ]
  },
  "LU": {
   "status": "prohibited",
   "rule": {
    "key": "No general right to wild camp; use designated sites."
   },
   "sources": [
    {
     "name": "Visit Luxembourg",
     "url": "https://www.visitluxembourg.com/plan-your-stay/stay/camping"
    }
   ],
   "guides": [
    "regio-luxembourg"
   ],
   "routes": [
    {
     "name": "Visit Luxembourg",
     "url": "https://www.visitluxembourg.com/experience-luxembourg/nature-outdoors/cycling",
     "meta": [
      "Route catalogue",
      "By route"
     ]
    }
   ]
  },
  "DE": {
   "status": "regional",
   "rule": {
    "key": "Get permission or use a designated trekking site; check state rules."
   },
   "sources": [
    {
     "name": "BNatSchG",
     "url": "https://www.gesetze-im-internet.de/bnatschg_2009/__59.html"
    }
   ],
   "guides": [
    "regio-brandenburg"
   ],
   "routes": [
    {
     "name": "Radnetz Deutschland",
     "url": "https://www.radnetz-deutschland.de/en.html",
     "meta": [
      "D routes",
      "By route"
     ]
    }
   ]
  },
  "DK": {
   "status": "designated",
   "rule": {
    "key": "Use official designated camping forests and shelters."
   },
   "text": {
    "en": "In more than 275 state woodlands you may pitch a tent for one night: at most two tents, out of sight of buildings and roads. Free primitive campsites allow two nights.",
    "nl": "In meer dan 275 staatsbossen mag je één nacht een tent opzetten: maximaal twee tenten, uit zicht van gebouwen en wegen. Op gratis primitieve kampeerplekken mag je twee nachten blijven."
   },
   "sources": [
    {
     "name": "Naturstyrelsen",
     "url": "https://eng.naturstyrelsen.dk/experience-nature/sleeping-outside-in-nature"
    }
   ]
  },
  "SE": {
   "status": "access",
   "rule": {
    "key": "Right of public access; stay briefly and leave no trace."
   },
   "sources": [
    {
     "name": "Naturvårdsverket",
     "url": "https://www.naturvardsverket.se/en/topics/the-right-of-public-access/activities-and-places/camping--tents/"
    }
   ],
   "guides": [
    "regio-smaland",
    "regio-skane"
   ],
   "routes": [
    {
     "name": "Kattegattleden",
     "url": "https://kattegattleden.hoodin.com/en/item/ladda-ner-gpx-filer-9/ws8jxpvouxsf02inl57oyen686qv3lba",
     "meta": [
      "Coastal route",
      "Direct download"
     ]
    }
   ]
  },
  "NO": {
   "status": "access",
   "rule": {
    "key": "Utmark, 150 m away, usually max 2 nights."
   },
   "sources": [
    {
     "name": "Environment Agency",
     "url": "https://www.environmentagency.no/areas-of-activity/right-to-roam/camping/"
    }
   ],
   "guides": [
    "regio-hardangervidda"
   ]
  },
  "FR": {
   "status": "local",
   "rule": {
    "key": "Check park and municipal rules and get permission."
   },
   "sources": [
    {
     "name": "Parcs nationaux",
     "url": "https://www.parcsnationaux.fr/"
    }
   ],
   "guides": [
    "regio-france-bivouac"
   ],
   "routes": [
    {
     "name": "France Vélo Tourisme",
     "url": "https://en.francevelotourisme.com/cycle-route",
     "meta": [
      "Official routes",
      "By route"
     ]
    }
   ]
  },
  "CH": {
   "status": "local",
   "rule": {
    "key": "Often only carefully above tree line."
   },
   "sources": [
    {
     "name": "SAC",
     "url": "https://www.sac-cas.ch/de/umwelt/bergsport-und-umwelt/campieren-und-biwakieren/"
    }
   ],
   "guides": [
    "regio-swiss-alps"
   ],
   "routes": [
    {
     "name": "SchweizMobil",
     "url": "https://schweizmobil.ch/en/cycling-in-switzerland",
     "meta": [
      "Official network",
      "Plus"
     ]
    }
   ]
  },
  "AT": {
   "status": "permission",
   "rule": {
    "key": "Forest only with permission; check state."
   },
   "sources": [
    {
     "name": "Forstgesetz",
     "url": "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10010371&Paragraf=33"
    }
   ],
   "guides": [
    "regio-austria-alps"
   ]
  },
  "IT": {
   "status": "regional",
   "rule": {
    "key": "Regional, municipal and park rules apply."
   },
   "sources": [
    {
     "name": "CAI",
     "url": "https://www.cai.it/"
    }
   ],
   "guides": [
    "regio-italian-alps"
   ],
   "routes": [
    {
     "name": "Bicitalia",
     "url": "https://www.bicitalia.org/",
     "meta": [
      "National network",
      "Corridor"
     ]
    }
   ]
  },
  "GB": {
   "status": "regional",
   "rule": {
    "en": "Scotland: right of access. England and Wales: landowner permission, except parts of Dartmoor.",
    "nl": "Schotland: vrije toegang. Engeland en Wales: toestemming van de eigenaar, behalve delen van Dartmoor."
   },
   "sources": [
    {
     "name": "Outdoor Access Scotland",
     "url": "https://www.outdooraccess-scotland.scot/practical-guide-all/camping"
    },
    {
     "name": "Dartmoor National Park",
     "url": "https://www.dartmoor.gov.uk/enjoy-dartmoor/outdoor-activities/camping"
    }
   ],
   "text": {
    "en": "In Scotland, camp light, in small groups and for two or three nights per spot, away from fields, buildings and roads. Some areas, such as Loch Lomond, need a permit. On Dartmoor, backpack camping is allowed in mapped parts of the open moor for one or two nights.",
    "nl": "In Schotland kampeer je licht, in kleine groepen en twee of drie nachten per plek, uit de buurt van akkers, gebouwen en wegen. Sommige gebieden, zoals Loch Lomond, vragen een vergunning. Op Dartmoor mag je in aangegeven delen van de open heide één of twee nachten met een trekkerstent staan."
   }
  },
  "FI": {
   "status": "access",
   "rule": {
    "en": "Everyone's right: temporary camping at a reasonable distance from homes.",
    "nl": "Jokamiehenoikeus: tijdelijk kamperen op redelijke afstand van huizen."
   },
   "sources": [
    {
     "name": "Metsähallitus",
     "url": "https://www.luontoon.fi/en/activities/hiking-and-outdoor-recreation/everymans-rights"
    }
   ],
   "text": {
    "en": "Not in yards, fields or plantations. Nature reserves can limit camping to marked sites. An open fire needs the landowner's permission.",
    "nl": "Niet in tuinen, akkers of kwekerijen. In natuurreservaten mag het soms alleen op aangegeven plekken. Voor een open vuur heb je toestemming van de eigenaar nodig."
   }
  },
  "IS": {
   "status": "allowed",
   "rule": {
    "en": "Up to three tents for one night on uncultivated land, unless signs say otherwise.",
    "nl": "Maximaal drie tenten één nacht op onbebouwde grond, tenzij borden iets anders zeggen."
   },
   "sources": [
    {
     "name": "Umhverfisstofnun",
     "url": "https://ust.is/english/visiting-iceland/travel-information/where-can-you-camp/"
    }
   ],
   "text": {
    "en": "Not if a campsite is close by. Longer stays, more tents or a campervan need the landowner's permission. Some protected areas allow camping only at campsites.",
    "nl": "Niet als er een camping vlakbij is. Langer blijven, meer tenten of een camper vraagt toestemming van de eigenaar. Sommige beschermde gebieden staan kamperen alleen op campings toe."
   }
  },
  "EE": {
   "status": "access",
   "rule": {
    "en": "One night on unfenced, unmarked land, out of sight of homes, unless the owner forbids it.",
    "nl": "Eén nacht op onomheinde, ongemarkeerde grond uit zicht van huizen, tenzij de eigenaar het verbiedt."
   },
   "sources": [
    {
     "name": "RMK",
     "url": "https://rmk.ee/en/exploring-nature/rules-of-conduct/freedom-to-roam/"
    }
   ],
   "text": {
    "en": "Longer stays need permission. RMK runs free campsites across the country. Protected areas have their own rules.",
    "nl": "Langer blijven vraagt toestemming. RMK heeft gratis kampeerplekken in het hele land. Beschermde gebieden hebben eigen regels."
   }
  },
  "PL": {
   "status": "designated",
   "rule": {
    "en": "In forests only in designated 'Zanocuj w lesie' areas.",
    "nl": "In bossen alleen in aangewezen 'Zanocuj w lesie'-gebieden."
   },
   "sources": [
    {
     "name": "Lasy Państwowe",
     "url": "https://www.lasy.gov.pl/pl/informacje/faq/biwakowanie"
    },
    {
     "name": "Zanocuj w lesie",
     "url": "https://zanocujwlesie.lasy.gov.pl/"
    }
   ],
   "text": {
    "en": "Up to nine people for two nights, without registering. No open fire. Elsewhere in the forest camping is not allowed.",
    "nl": "Tot negen personen twee nachten, zonder aanmelden. Geen open vuur. Elders in het bos mag kamperen niet."
   }
  },
  "CZ": {
   "status": "designated",
   "rule": {
    "en": "In forests only at designated places, unless the owner allows it.",
    "nl": "In bossen alleen op aangewezen plekken, tenzij de eigenaar het toestaat."
   },
   "sources": [
    {
     "name": "Ministry of Agriculture",
     "url": "https://mze.gov.cz/public/portal/mze/legislativa/vap43356-8441"
    }
   ],
   "text": {
    "en": "National parks ban camping outside designated sites. Protected landscape areas do not allow tents.",
    "nl": "Nationale parken verbieden kamperen buiten aangewezen plekken. In beschermde landschapsgebieden zijn tenten niet toegestaan."
   }
  },
  "SK": {
   "status": "designated",
   "rule": {
    "en": "In protected areas, camping outside designated sites is prohibited.",
    "nl": "In beschermde gebieden is kamperen buiten aangewezen plekken verboden."
   },
   "sources": [
    {
     "name": "State Nature Conservancy",
     "url": "https://zasahovytim.sopsr.sk/en/safety/"
    }
   ],
   "text": {
    "en": "In bear country, keep food away from your tent.",
    "nl": "In berengebied houd je eten weg van je tent."
   }
  },
  "SI": {
   "status": "prohibited",
   "rule": {
    "en": "Wild camping is not allowed anywhere in Slovenia.",
    "nl": "Wildkamperen is in heel Slovenië verboden."
   },
   "sources": [
    {
     "name": "Slovenia.info",
     "url": "https://www.slovenia.info/en/stories/campsites-in-slovenia-stay-close-to-nature"
    },
    {
     "name": "Triglav National Park",
     "url": "https://www.tnp.si/en/visiting-park/information-for-visitors/code-of-conduct/"
    }
   ],
   "text": {
    "en": "Municipalities in the Julian Alps fine up to €500 per person. In Triglav National Park, camp only at campsites.",
    "nl": "Gemeenten in de Julische Alpen geven boetes tot €500 per persoon. In Nationaal Park Triglav alleen op campings."
   }
  },
  "HR": {
   "status": "prohibited",
   "rule": {
    "en": "Camping outside campsites and designated areas is prohibited.",
    "nl": "Kamperen buiten campings en aangewezen terreinen is verboden."
   },
   "sources": [
    {
     "name": "Hospitality and Catering Act",
     "url": "https://mint.gov.hr/UserDocsImages/arhiva/act-tourism-catering.pdf"
    }
   ],
   "text": {
    "en": "Inspectors can fine you and seal the tent.",
    "nl": "Inspecteurs kunnen een boete geven en de tent verzegelen."
   }
  },
  "PT": {
   "status": "local",
   "rule": {
    "en": "No overnight stays in campervans in protected areas, Natura 2000 sites or on the coast. Many municipalities ban camping outside campsites.",
    "nl": "Niet overnachten met een camper in beschermde gebieden, Natura 2000 of aan de kust. Veel gemeenten verbieden kamperen buiten campings."
   },
   "sources": [
    {
     "name": "Visit Portugal",
     "url": "https://www.visitportugal.com/en/content/campervanning"
    }
   ],
   "text": {
    "en": "Elsewhere, campervans may stay up to 48 hours per municipality unless local rules say otherwise.",
    "nl": "Elders mag een camper maximaal 48 uur per gemeente blijven, tenzij lokale regels iets anders zeggen."
   }
  },
  "ES": {
   "status": "regional",
   "rule": {
    "en": "Free camping is banned in most regions; some mountain parks allow a one-night bivouac.",
    "nl": "Vrij kamperen is in de meeste regio's verboden; sommige bergparken staan een bivak van één nacht toe."
   },
   "sources": [
    {
     "name": "Parcs Naturals de Catalunya",
     "url": "https://parcsnaturals.gencat.cat/en/xarxa-de-parcs/cadi/gaudeix-del-parc/consells/regulacio-dactivitats/index.html"
    }
   ],
   "text": {
    "en": "Rules differ per region and park, for example sunset to sunrise near refuges in the Cadí park in Catalonia. Check the region before you go.",
    "nl": "De regels verschillen per regio en park, bijvoorbeeld van zonsondergang tot zonsopgang bij berghutten in het Cadí-park in Catalonië. Check de regio vooraf."
   }
  },
  "IE": {
   "status": "permission",
   "rule": {
    "en": "No right of access: ask the landowner.",
    "nl": "Geen recht op toegang: vraag de eigenaar."
   },
   "sources": [
    {
     "name": "Leave No Trace Ireland",
     "url": "https://www.leavenotraceireland.org/love-this-place-leave-no-trace/camping-ireland/"
    },
    {
     "name": "Coillte",
     "url": "https://www.coillte.ie/faqs/"
    }
   ],
   "text": {
    "en": "Coillte allows one night without a permit at a few designated wild camping sites in state forests. Some places, such as Killarney National Park, ban camping.",
    "nl": "Coillte staat één nacht zonder vergunning toe op een paar aangewezen wildkampeerplekken in staatsbossen. Sommige plekken, zoals Killarney National Park, verbieden kamperen."
   }
  },
  "LT": {
   "status": "designated",
   "rule": {
    "en": "Tents overnight only at designated campsites.",
    "nl": "Overnachten in een tent alleen op aangewezen kampeerplekken."
   },
   "sources": [
    {
     "name": "Lithuania Travel",
     "url": "https://lithuania.travel/en/what-to-do/active-recreation/cycling-trips/camping-rules-and-recommendations"
    }
   ],
   "text": {
    "en": "Fires only at campsites or marked spots. Not on Baltic beaches and dunes or in nature reserves.",
    "nl": "Vuur alleen op kampeerplekken of aangegeven plekken. Niet op stranden en duinen aan de Oostzee of in natuurreservaten."
   }
  },
  "LV": {
   "status": "permission",
   "rule": {
    "en": "In protected areas, tents only at designated sites or with the landowner's consent.",
    "nl": "In beschermde gebieden alleen een tent op aangewezen plekken of met toestemming van de eigenaar."
   },
   "sources": [
    {
     "name": "Latvia Travel",
     "url": "https://www.latvia.travel/en/latvian-nature-common-code-conduct"
    }
   ]
  },
  "RO": {
   "status": "designated",
   "rule": {
    "en": "In protected areas, camp only at designated sites.",
    "nl": "In beschermde gebieden alleen kamperen op aangewezen plekken."
   },
   "sources": [
    {
     "name": "Romsilva",
     "url": "https://www.rosilva.ro/articole/activitatea_de_turism__p_1539.htm"
    }
   ],
   "text": {
    "en": "Ask the park administration where you may camp. No open fires.",
    "nl": "Vraag de parkbeheerder waar je mag staan. Geen open vuur."
   }
  },
  "BG": {
   "status": "designated",
   "rule": {
    "en": "In national parks, camping and fires only at marked sites.",
    "nl": "In nationale parken alleen kamperen en vuur maken op aangegeven plekken."
   },
   "sources": [
    {
     "name": "Rila National Park",
     "url": "https://rilanationalpark.bg/tourism/general-information/rules-and-prohibitions-2.html"
    }
   ],
   "text": {
    "en": "Camping on coastal dunes is fined.",
    "nl": "Kamperen in de duinen aan de kust wordt beboet."
   }
  },
  "GE": {
   "status": "allowed",
   "rule": {
    "en": "Wild camping is widely accepted; in national parks only at designated sites.",
    "nl": "Wildkamperen wordt breed geaccepteerd; in nationale parken alleen op aangewezen plekken."
   },
   "sources": [
    {
     "name": "Georgia Travel",
     "url": "https://georgia.travel/wild-camping-in-georgia"
    }
   ],
   "text": {
    "en": "Some parks need a permit or booking. Light fires only where allowed.",
    "nl": "Sommige parken vragen een vergunning of reservering. Maak alleen vuur waar dat mag."
   }
  },
  "US": {
   "status": "regional",
   "rule": {
    "en": "Dispersed camping is allowed on most federal public land, usually up to 14 days.",
    "nl": "Vrij kamperen mag op het meeste federale land, meestal tot 14 dagen."
   },
   "sources": [
    {
     "name": "Bureau of Land Management",
     "url": "https://www.blm.gov/programs/recreation/camping"
    }
   ],
   "text": {
    "en": "This applies to Bureau of Land Management land and most national forests; after the limit, move on. National parks need a campground or a backcountry permit. Check the local office.",
    "nl": "Dit geldt voor land van het Bureau of Land Management en de meeste national forests; daarna trek je verder. In national parks heb je een camping of een backcountry-vergunning nodig. Check het lokale kantoor."
   }
  },
  "CA": {
   "status": "regional",
   "rule": {
    "en": "Crown land camping is often allowed; rules differ per province.",
    "nl": "Kamperen op Crown land mag vaak; de regels verschillen per provincie."
   },
   "sources": [
    {
     "name": "Government of Ontario",
     "url": "https://www.ontario.ca/page/recreational-activities-on-crown-land"
    },
    {
     "name": "Non-resident permit",
     "url": "https://www.ontario.ca/page/non-resident-crown-land-camping"
    }
   ],
   "text": {
    "en": "Ontario: up to 21 days per site per year. Non-residents need a permit north of the French and Mattawa rivers. National and provincial parks need a campground or permit.",
    "nl": "Ontario: tot 21 dagen per plek per jaar. Niet-inwoners hebben ten noorden van de French en Mattawa River een vergunning nodig. In nationale en provinciale parken heb je een camping of vergunning nodig."
   }
  },
  "CL": {
   "status": "designated",
   "rule": {
    "en": "In national parks, camp only in marked areas.",
    "nl": "In nationale parken alleen kamperen op aangegeven plekken."
   },
   "sources": [
    {
     "name": "CONAF",
     "url": "https://www.conaf.cl/parques-nacionales/nuestros-parques/uso-publico/"
    }
   ],
   "text": {
    "en": "Campfires are banned and fines are high. Torres del Paine needs bookings in advance.",
    "nl": "Kampvuren zijn verboden en de boetes zijn hoog. Voor Torres del Paine moet je vooraf reserveren."
   }
  },
  "AR": {
   "status": "designated",
   "rule": {
    "en": "In national parks, camp only at designated sites, often free with registration.",
    "nl": "In nationale parken alleen op aangewezen plekken, vaak gratis met registratie."
   },
   "sources": [
    {
     "name": "Parques Nacionales",
     "url": "https://www.argentina.gob.ar/parquesnacionales"
    }
   ],
   "text": {
    "en": "Fire rules differ per park.",
    "nl": "De vuurregels verschillen per park."
   }
  },
  "AU": {
   "status": "regional",
   "rule": {
    "en": "Rules differ per state; many state forests allow free camping.",
    "nl": "De regels verschillen per staat; in veel staatsbossen mag je gratis kamperen."
   },
   "sources": [
    {
     "name": "Forestry Corporation of NSW",
     "url": "https://www.forestrycorporation.com.au/visit/virtual-visitor-centre/camping-in-nsw-state-forests"
    }
   ],
   "text": {
    "en": "In New South Wales state forests almost anywhere except roads, picnic areas and plantations, for up to four weeks. National parks usually only allow campgrounds. Watch for fire bans.",
    "nl": "In de staatsbossen van New South Wales bijna overal behalve op wegen, picknickplekken en plantages, tot vier weken. Nationale parken staan meestal alleen campings toe. Let op vuurverboden."
   }
  },
  "NZ": {
   "status": "regional",
   "rule": {
    "en": "Freedom camping, also in a tent, is allowed on conservation land unless signs say otherwise.",
    "nl": "Freedom camping, ook met een tent, mag op natuurterrein tenzij borden iets anders zeggen."
   },
   "sources": [
    {
     "name": "Department of Conservation",
     "url": "https://www.doc.govt.nz/parks-and-recreation/places-to-stay/stay-at-a-campsite/freedom-camping/"
    }
   ],
   "text": {
    "en": "Some sites are only for certified self-contained vehicles or limit the number of nights. Councils set their own rules.",
    "nl": "Sommige plekken zijn alleen voor gecertificeerde self-contained voertuigen of beperken het aantal nachten. Gemeenten hebben eigen regels."
   }
  },
  "JP": {
   "status": "designated",
   "rule": {
    "en": "In national parks, camp only at designated campsites.",
    "nl": "In nationale parken alleen op aangewezen campings."
   },
   "sources": [
    {
     "name": "Japan National Tourism Organization",
     "url": "https://www.japan.travel/national-parks/plan-your-visit/guides-and-stories/camping-in-japans-national-parks/"
    }
   ],
   "text": {
    "en": "Campfires are usually prohibited. Mountain huts are an option on longer hikes.",
    "nl": "Kampvuren zijn meestal verboden. Op langere tochten zijn berghutten een optie."
   }
  },
  "AL": {
   "status": "allowed",
   "rule": {
    "en": "Camping is allowed in national parks and along the coast, except where an area bans it.",
    "nl": "Kamperen mag in nationale parken en langs de kust, behalve waar een gebied het verbiedt."
   },
   "text": {
    "en": "Before you pitch in a protected area, check with the National Agency for Protected Areas or the local municipality.",
    "nl": "Check in een beschermd gebied vooraf bij het nationale agentschap voor beschermde gebieden of bij de gemeente."
   },
   "sources": [
    {
     "name": "Albanian National Tourism Agency",
     "url": "https://akt.gov.al/en/aventura/kamping/"
    }
   ]
  },
  "BA": {
   "status": "local",
   "rule": {
    "en": "Landmines still lie in some areas: camp only at campsites or on ground you know is safe, never off marked paths.",
    "nl": "In sommige gebieden liggen nog landmijnen: kampeer alleen op campings of op grond waarvan je weet dat die veilig is, nooit buiten gemarkeerde paden."
   },
   "text": {
    "en": "Suspected minefields are usually marked: respect every sign and stay out of abandoned buildings. The BH Mine Action Centre publishes an app with suspected areas.",
    "nl": "Verdachte mijnenvelden zijn meestal gemarkeerd: respecteer elk bord en blijf uit verlaten gebouwen. Het BH Mine Action Centre heeft een app met verdachte gebieden."
   },
   "sources": [
    {
     "name": "Belgian travel advice",
     "url": "https://diplomatie.belgium.be/nl/landen/bosnie-en-herzegovina/reizen-naar-bosnie-en-herzegovina-reisadvies/algemene-veiligheid-bosnie-en-herzegovina"
    },
    {
     "name": "BHMAC mine app (ReliefWeb)",
     "url": "https://reliefweb.int/report/bosnia-and-herzegovina/there-s-app"
    }
   ]
  },
  "CY": {
   "status": "designated",
   "rule": {
    "en": "In state forests, camp only at the official camping sites.",
    "nl": "In staatsbossen kampeer je alleen op de officiële kampeerplaatsen."
   },
   "text": {
    "en": "Camping elsewhere in a state forest can bring a fine of up to €5,000. Fires are banned in and within 2 km of state forests, except at designated spots.",
    "nl": "Elders kamperen in een staatsbos kan een boete tot € 5.000 opleveren. Vuur is verboden in en tot 2 km rond staatsbossen, behalve op aangewezen plekken."
   },
   "sources": [
    {
     "name": "Cyprus Mail: Forestry Department",
     "url": "https://cyprus-mail.com/2025/08/11/wild-camping-in-state-forests-is-illegal-forestry-department-says"
    }
   ]
  },
  "GR": {
   "status": "prohibited",
   "rule": {
    "en": "Camping outside licensed campsites is not allowed.",
    "nl": "Kamperen buiten erkende campings is niet toegestaan."
   },
   "text": {
    "en": "The fine is €300 per person, tent or vehicle. Beaches, forests and archaeological sites are strictly off limits.",
    "nl": "De boete is € 300 per persoon, tent of voertuig. Stranden, bossen en archeologische plaatsen zijn streng verboden terrein."
   },
   "sources": [
    {
     "name": "Eurocampings (ACSI)",
     "url": "https://www.eurocampings.co.uk/greece/"
    },
    {
     "name": "Greek Reporter",
     "url": "https://greekreporter.com/2026/06/04/greece-free-camping-fines/"
    }
   ]
  },
  "HU": {
   "status": "allowed",
   "rule": {
    "en": "In forests you may pitch a tent for up to 24 hours; longer needs the forest manager's consent.",
    "nl": "In bossen mag je maximaal 24 uur een tent opzetten; langer vraagt toestemming van de bosbeheerder."
   },
   "text": {
    "en": "This comes from the Forest Act and covers forests only: fields and other private land need the owner's permission. In national parks and nature reserves, camp only at designated sites or with permission from the park directorate. Light fires only at designated fire spots.",
    "nl": "Dit staat in de boswet en geldt alleen voor bossen: voor akkers en ander privéterrein heb je toestemming van de eigenaar nodig. In nationale parken en natuurreservaten kampeer je alleen op aangewezen plekken of met toestemming van de parkdirectie. Maak alleen vuur op aangewezen vuurplaatsen."
   },
   "sources": [
    {
     "name": "Hungarian Forest Act",
     "url": "https://njt.jog.gov.hu/jogszabaly/2009-37-00-00"
    },
    {
     "name": "Pénzcentrum",
     "url": "https://www.penzcentrum.hu/hellovidek/20230726/brutalis-birsagot-kaphat-ezert-rengeteg-magyar-ez-tilos-ha-turazni-mesz-1167576"
    }
   ]
  },
  "KG": {
   "status": "allowed",
   "rule": {
    "en": "Wild camping is generally tolerated in remote areas.",
    "nl": "Wildkamperen wordt in afgelegen gebieden over het algemeen gedoogd."
   },
   "text": {
    "en": "Stay off private land and ask permission where needed, for example near herders on summer pastures. State nature reserves are stricter than nature parks: check with the reserve before you camp.",
    "nl": "Blijf van privéterrein af en vraag waar nodig toestemming, bijvoorbeeld bij herders op zomerweides. Staatsnatuurreservaten zijn strenger dan natuurparken: check bij het reservaat voordat je kampeert."
   },
   "sources": [
    {
     "name": "World Travel Guide",
     "url": "https://www.worldtravelguide.net/guides/asia/kyrgyzstan/region-hotels/"
    }
   ]
  },
  "KR": {
   "status": "designated",
   "rule": {
    "en": "In national parks, camp only at designated campsites.",
    "nl": "In nationale parken alleen op aangewezen campings."
   },
   "text": {
    "en": "Camping elsewhere in a park breaks the Natural Parks Act; fines start at 200,000 won and rise for repeat offences.",
    "nl": "Elders in een park kamperen is in strijd met de Natural Parks Act; boetes beginnen bij 200.000 won en lopen op bij herhaling."
   },
   "sources": [
    {
     "name": "Asia Economy: national park fines",
     "url": "https://www.asiae.co.kr/en/article/2022110120453091809"
    }
   ]
  },
  "LI": {
   "status": "designated",
   "rule": {
    "en": "Camping in forests is prohibited by law; use a campsite.",
    "nl": "Kamperen in bossen is wettelijk verboden; ga naar een camping."
   },
   "text": {
    "en": "The Forest Act bans camping and caravans in forests unless the government grants an exception.",
    "nl": "De boswet verbiedt kamperen en caravans in bossen, tenzij de regering een uitzondering maakt."
   },
   "sources": [
    {
     "name": "Liechtenstein Forest Act",
     "url": "https://www.gesetze.li/konso/pdf/1991042000"
    }
   ]
  },
  "ME": {
   "status": "prohibited",
   "rule": {
    "en": "Camping outside official campsites is not allowed.",
    "nl": "Kamperen buiten officiële campings is niet toegestaan."
   },
   "sources": [
    {
     "name": "Eurocampings (ACSI)",
     "url": "https://www.eurocampings.co.uk/montenegro/"
    }
   ]
  },
  "MN": {
   "status": "allowed",
   "rule": {
    "en": "You can camp almost anywhere outside protected areas.",
    "nl": "Je kunt bijna overal kamperen buiten beschermde gebieden."
   },
   "text": {
    "en": "National parks charge an entry fee and some ban camping. Military and border zones are off limits.",
    "nl": "Nationale parken vragen entreegeld en sommige verbieden kamperen. Militaire gebieden en grenszones zijn verboden terrein."
   },
   "sources": [
    {
     "name": "World Travel Guide",
     "url": "https://www.worldtravelguide.net/guides/asia/mongolia/region-hotels"
    },
    {
     "name": "Travellerspoint",
     "url": "https://guide.travellerspoint.com/Mongolia/"
    }
   ]
  },
  "MT": {
   "status": "permission",
   "rule": {
    "en": "Camp at a designated site; protected areas need permission from the Environment and Resources Authority.",
    "nl": "Kampeer op een aangewezen plek; beschermde gebieden vragen toestemming van de Environment and Resources Authority."
   },
   "text": {
    "en": "On Comino, camping is only allowed at the Tal-Ful site unless the authority approves it.",
    "nl": "Op Comino mag je alleen op de plek Tal-Ful kamperen, tenzij de autoriteit toestemming geeft."
   },
   "sources": [
    {
     "name": "Environment and Resources Authority",
     "url": "https://era.org.mt/press-releases/clarifications-about-camping-in-comino/"
    }
   ]
  },
  "OM": {
   "status": "allowed",
   "rule": {
    "en": "Wild camping on public land is legal; stay off private land.",
    "nl": "Wildkamperen op openbaar land mag; blijf van privéterrein af."
   },
   "text": {
    "en": "Six nature reserves need a permit for camping. Take all rubbish with you and do not camp in a wadi when rain is possible.",
    "nl": "Zes natuurreservaten vragen een vergunning om te kamperen. Neem al je afval mee en kampeer niet in een wadi als er regen kan vallen."
   },
   "sources": [
    {
     "name": "Rough Guides",
     "url": "https://www.roughguides.com/articles/wild-camping-oman/"
    },
    {
     "name": "Gulf News: nature reserves",
     "url": "https://gulfnews.com/world/gulf/oman/oman-tightens-environmental-regulations-across-six-nature-reserves-1.500733986"
    }
   ]
  },
  "TH": {
   "status": "designated",
   "rule": {
    "en": "In national parks, camp only in designated camping areas.",
    "nl": "In nationale parken alleen op aangewezen kampeerplekken."
   },
   "text": {
    "en": "Book through the Department of National Parks or the park itself. Wildlife sanctuaries have stricter rules than national parks.",
    "nl": "Reserveer via het Department of National Parks of bij het park zelf. Wildreservaten hebben strengere regels dan nationale parken."
   },
   "sources": [
    {
     "name": "Thairath",
     "url": "https://en.thairath.co.th/lifestyle/travel/2951606"
    }
   ]
  },
  "TR": {
   "status": "permission",
   "rule": {
    "en": "No general right to wild camp. In forests, camp only at licensed sites.",
    "nl": "Geen algemeen recht op wildkamperen. In bossen alleen op erkende kampeerplaatsen."
   },
   "text": {
    "en": "Many provinces close their forests completely during the fire season, often from June into autumn. Elsewhere, ask the landowner first.",
    "nl": "Veel provincies sluiten hun bossen in het brandseizoen volledig af, vaak van juni tot in de herfst. Vraag elders eerst de grondeigenaar."
   },
   "sources": [
    {
     "name": "Daily Sabah",
     "url": "https://www.dailysabah.com/turkiye/turkiye-tightens-forest-access-as-wildfire-season-approaches/news"
    }
   ]
  },
  "TW": {
   "status": "designated",
   "rule": {
    "en": "In national parks, camp only at designated campgrounds.",
    "nl": "In nationale parken alleen op aangewezen kampeerterreinen."
   },
   "text": {
    "en": "Many mountain trails need both a park entry permit and a mountain entry permit; campsites are booked in the same system.",
    "nl": "Veel bergroutes vragen zowel een parkvergunning als een bergvergunning; kampeerplekken boek je in hetzelfde systeem."
   },
   "sources": [
    {
     "name": "Taiwan national parks hiking portal",
     "url": "https://hike.taiwan.gov.tw/en/notice_a4.aspx"
    }
   ]
  },
  "ZA": {
   "status": "designated",
   "rule": {
    "en": "In national parks, camp only at booked campsites.",
    "nl": "In nationale parken alleen op geboekte kampeerplaatsen."
   },
   "text": {
    "en": "In parks with dangerous animals you may only leave your vehicle in designated areas. Outside parks, ask the landowner.",
    "nl": "In parken met gevaarlijke dieren mag je alleen op aangewezen plekken uit je voertuig. Vraag buiten parken de grondeigenaar."
   },
   "sources": [
    {
     "name": "SANParks",
     "url": "https://www.sanparks.org/travel/plan/useful-information/rules-regulations"
    }
   ]
  }
 },
 "parents": {
  "AX": "FI",
  "FO": "DK",
  "GL": "DK",
  "GI": "GB",
  "JE": "GB",
  "GG": "GB",
  "IM": "GB",
  "BM": "GB",
  "KY": "GB",
  "VG": "GB",
  "TC": "GB",
  "AI": "GB",
  "MS": "GB",
  "FK": "GB",
  "SH": "GB",
  "PN": "GB",
  "PR": "US",
  "GU": "US",
  "VI": "US",
  "AS": "US",
  "MP": "US",
  "PF": "FR",
  "NC": "FR",
  "WF": "FR",
  "BL": "FR",
  "MF": "FR",
  "PM": "FR",
  "AW": "NL",
  "CW": "NL",
  "SX": "NL",
  "HK": "CN",
  "MO": "CN",
  "CK": "NZ",
  "NU": "NZ",
  "NF": "AU"
 },
 "guides": {
  "regio-smaland": {
   "title": "Småland: lakes and production forest",
   "location": "Växjö Region · Sweden",
   "text": "A promising region for a discreet overnight stay under the right of public access. Find uncultivated land well away from homes and check local nature reserve rules.",
   "facts": [
    [
     "Stay",
     "1–2 nights"
    ],
    [
     "Cost",
     "Free"
    ],
    [
     "Water",
     "Filter water or refill elsewhere"
    ]
   ],
   "check": "No right to fire. In the event of drought, a complete fire ban may apply. Stay away from houses, fields and vulnerable nature.",
   "source": {
    "name": "Naturvårdsverket",
    "url": "https://www.naturvardsverket.se/en/topics/the-right-of-public-access/activities-and-places/camping--tents/"
   }
  },
  "regio-brandenburg": {
   "title": "Brandenburg Lake Region",
   "location": "North of Berlin · Germany",
   "text": "Brandenburg offers more options for non-motorized travelers than many other states, but ownership, forest rights and protected areas remain decisive.",
   "facts": [
    [
     "Stay",
     "Usually 1 night"
    ],
    [
     "Cost",
     "Free with valid permission"
    ],
    [
     "Water",
     "Not guaranteed"
    ]
   ],
   "check": "Don't automatically consider a beautiful forest plot as permission. Better choose a trekking spot or ask the owner.",
   "source": {
    "name": "Brandenburg regulations",
    "url": "https://bravors.brandenburg.de/gesetze/bbgnatschag_2013"
   }
  },
  "regio-utrecht": {
   "title": "Utrechtse Heuvelrug",
   "location": "Province of Utrecht · Netherlands",
   "text": "Wild camping is not generally permitted here. Host networks, private gardens and landowner permission can help you find an affordable stay along this corridor.",
   "facts": [
    [
     "Stay",
     "By appointment"
    ],
    [
     "Cost",
     "Depends on the platform"
    ],
    [
     "Water",
     "At host"
    ]
   ],
   "check": "Wild camping is not a legal standard option here. Use a guest network or request permission on private property before arriving.",
   "source": {
    "name": "Vrienden op de Fiets",
    "url": "https://www.vriendenopdefiets.nl/"
   }
  },
  "regio-skane": {
   "title": "Skåneleden shelters",
   "location": "Skåne · Sweden",
   "text": "There are shelters and simple rest areas along long-distance routes. Check per shelter whether reservations, making a fire or tents next to it are allowed.",
   "facts": [
    [
     "Stay",
     "Usually 1 night"
    ],
    [
     "Cost",
     "Often free"
    ],
    [
     "Water",
     "Not always present"
    ]
   ],
   "check": "A shelter marking says nothing about availability. Always take a tent with you as a fallback option.",
   "source": {
    "name": "OpenStreetMap + local route manager",
    "url": "https://www.skaneleden.se/en"
   }
  },
  "regio-hardangervidda": {
   "title": "Norwegian utmark",
   "location": "Hardangervidda region · Norway",
   "text": "In Norwegian Utmark you can usually spend the night with a small tent. This regional guide does not describe a specific location: check locally whether the land is actually undeveloped and uncultivated.",
   "facts": [
    [
     "Stay",
     "Maximum 2 nights; longer in remote mountain areas"
    ],
    [
     "Cost",
     "Free"
    ],
    [
     "Water",
     "Check and treat the water yourself"
    ]
   ],
   "check": "Stay at least 150 meters from inhabited houses and cabins. Local rules apply, among other things, in busy areas; fire in or near forest is normally prohibited from April 15 to September 15. A DNT or other mountain hut is not automatically free.",
   "source": {
    "name": "Norwegian Environment Agency",
    "url": "https://www.environmentagency.no/areas-of-activity/right-to-roam/camping/"
   }
  },
  "regio-belgium-bivouac": {
   "title": "Belgian bivouac zones",
   "location": "Ardennes and Flemish nature reserves · Belgium",
   "text": "Wild camping is not generally permitted, but Belgium has basic bivouac areas along walking and cycling routes. Find designated sites using the individual OpenStreetMap pins, then check with the land manager.",
   "facts": [
    [
     "Stay",
     "Reserve ANB zones in advance for free; elsewhere according to manager"
    ],
    [
     "Cost",
     "Often free"
    ],
    [
     "Water",
     "Varies"
    ]
   ],
   "check": "This is regional guidance, not a specific place to stay. Flanders, Wallonia and local land managers set their own conditions; nature reserves are not open camping grounds.",
   "source": {
    "name": "Agency for Nature and Forest",
    "url": "https://natuurenbos.be/activiteiten/bivakzone"
   }
  },
  "regio-france-bivouac": {
   "title": "French bivouac regions",
   "location": "Alps, Pyrenees and other route areas · France",
   "text": "France has no general right to wild camp. A brief bivouac may be permitted locally, especially along long-distance routes, but each national park, nature reserve and municipality can set its own areas and times.",
   "facts": [
    [
     "Stay",
     "Usually only from evening to morning where permitted"
    ],
    [
     "Cost",
     "Free where explicitly permitted"
    ],
    [
     "Water",
     "Not guaranteed"
    ]
   ],
   "check": "Ask permission on private land and check the park page. Coasts, protected or classified locations, roads and locally prohibited zones are excluded; Strict fire regulations apply in Mediterranean areas.",
   "source": {
    "name": "Parcs nationaux de France",
    "url": "https://www.parcsnationaux.fr/fr"
   }
  },
  "regio-luxembourg": {
   "title": "Luxembourg: permission or official place",
   "location": "Mullerthal and Oesling · Luxembourg",
   "text": "Luxembourg has no general right to wild camp. Use an official campsite or a place with explicit permission; forests, nature reserves and route verges are not open overnight sites.",
   "facts": [
    [
     "Stay",
     "By appointment or according to site rules"
    ],
    [
     "Cost",
     "Varies"
    ],
    [
     "Water",
     "At official location"
    ]
   ],
   "check": "This guide is just a warning and search start. Use OSM for marked areas or ask the owner for permission in advance.",
   "source": {
    "name": "Visit Luxembourg",
    "url": "https://www.visitluxembourg.com/plan-your-stay/stay/camping"
   }
  },
  "regio-swiss-alps": {
   "title": "Swiss high alpine bivouac zone",
   "location": "Above the tree line · Switzerland",
   "text": "A single, careful night above treeline is possible in many places, but Switzerland has cantonal and municipal restrictions and many strictly protected areas.",
   "facts": [
    [
     "Stay",
     "One night, set up late and leave early"
    ],
    [
     "Cost",
     "Free where allowed"
    ],
    [
     "Water",
     "Check and treat the water yourself"
    ]
   ],
   "check": "Not in nature reserves, game rest areas or the Swiss National Park. Avoid riverbanks and floodplains, stay out of sight of huts and ask permission near alpine meadows or private land.",
   "source": {
    "name": "Swiss Alpine Club",
    "url": "https://www.sac-cas.ch/de/umwelt/bergsport-und-umwelt/campieren-und-biwakieren/"
   }
  },
  "regio-austria-alps": {
   "title": "Austria: forest is excluded",
   "location": "Alpine region · Austria",
   "text": "Camping or staying overnight in Austrian forest requires permission from the owner. Outside the forest, the rules differ per state and municipality; a high-alpine emergency or short bivouac is not a national free pass.",
   "facts": [
    [
     "Stay",
     "Only with permission or according to local regulations"
    ],
    [
     "Cost",
     "Varies"
    ],
    [
     "Water",
     "Not guaranteed"
    ]
   ],
   "check": "Don't just pitch a tent in a forest, nature reserve or landscape protection area. Find an explicit trekking spot, hut or ask the municipality and landowner.",
   "source": {
    "name": "Austrian Forstgesetz §33",
    "url": "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10010371&Paragraf=33"
   }
  },
  "regio-italian-alps": {
   "title": "Italian bivacco",
   "location": "Alps and Apennines · Italy",
   "text": "Italy mainly regulates camping regionally, provincially, municipally and per park. A temporary alpine bivouac may be treated differently from recreational camping, but is not automatically permitted.",
   "facts": [
    [
     "Stay",
     "Only according to regional or park rules"
    ],
    [
     "Cost",
     "Free where bivouac is explicitly permitted"
    ],
    [
     "Water",
     "Not guaranteed"
    ]
   ],
   "check": "Check with the municipality or park manager before arrival. Only use unmanned bivacco huts according to their own rules and do not take any risks with fire in fire-prone areas.",
   "source": {
    "name": "Club Alpino Italiano",
    "url": "https://www.cai.it/"
   }
  }
 }
};
