window.STORY = {
  "chapters": {
    "A18": {
      "id": "A18",
      "protagonist": "A",
      "hour": 18,
      "title": {
        "en": "One thing at a time",
        "ja": "一度に一つ"
      },
      "summary": {
        "en": "Rowan is told to keep the memorial quiet. The pier is already not quiet.",
        "ja": "ローワンは慰霊を静かに保てと言われる。桟橋は、すでに静かではない。"
      },
      "start": "A18_01",
      "tips": {
        "memorial order": {
          "en": "Tonight's instruction from the harbor office: keep the pier orderly and do not reopen the Ward finding.",
          "ja": "今夜の港事務所の指示。桟橋を静かに保ち、ウォードの件を蒸し返さないこと。"
        }
      },
      "nodes": {
        "A18_01": {
          "bg": "office",
          "bgm": "calm",
          "cast": [
            "rowan"
          ],
          "place": {
            "en": "Harbor office",
            "ja": "港事務所"
          },
          "text": {
            "en": [
              "The [[memorial order]] is one page. Rowan reads it twice, because the second reading is where the missing sentence usually is.",
              "There is no missing sentence. There is only a request dressed as an instruction. Harlan Pike wants the bell at 11:47 and no questions before it.",
              "The carbon copy of the order smells of the company office, not the harbor. Rowan notices that and does not write it down. Smell is not a fact he can use yet.",
              "A second sheet lists the patrol: ticket window, bakery corner, working pier, dispatch stair. The cold store is not on the list. A locked room that is not on a list is still a room.",
              "The office stove ticks as it cools. Rowan prefers a room that is slightly too cold. Warm rooms make people talk before the facts arrive.",
              "He notes the Pike watermark on the second sheet. A harbor order printed on company paper is still an order. It is also a return address.",
              "He puts the old Ward file on the desk and does not open it. One thing at a time."
            ],
            "ja": [
              "[[memorial order]]は一枚だ。ローワンは二度読む。抜けている一文は、たいてい二度目に見つかる。",
              "抜けた文はない。指示の顔をした依頼があるだけだ。ハーラン・パイクは、十一時四十七分の鐘と、その前に質問がないことを望んでいる。",
              "指示書の写しは、港ではなく会社の事務所の匂いがする。ローワンはそれに気づき、書かない。匂いは、まだ使える事実ではない。",
              "二枚目に巡回がある。切符窓口、パン屋の角、作業桟橋、通信室の階段。冷蔵室は一覧にない。一覧にない鍵付きの部屋も、部屋だ。",
              "事務所のストーブが冷めるときに鳴る。ローワンは、少し寒すぎる部屋を好む。暖かい部屋は、事実が着く前に人をしゃべらせる。",
              "二枚目にパイクの透かしがある。会社の紙に刷られた港の指示も、指示だ。返送先でもある。",
              "古いウォードの一件を机に置き、開けない。一度に一つ。"
            ]
          },
          "next": "A18_02"
        },
        "A18_02": {
          "text": {
            "en": [
              "The radio on the shelf mutters weather. Wind after ten. No storm worth an early sailing.",
              "Rowan writes the forecast under the order. Weather is a fact the office is willing to keep.",
              "The weather voice is bored. Bored weather is usually honest. Rowan writes the wind time and underlines after ten, not before.",
              "If he walks now, the file waits in a drawer that other people can open. If he reads now, the pier fills with people who will later say they saw nothing.",
              "The file and the pier are both waiting. He has to choose which one the first hour belongs to."
            ],
            "ja": [
              "棚の無線が天気をつぶやく。十時過ぎから風。早出しを正当化する嵐ではない。",
              "ローワンは予報を指示書の下に書く。天気は、事務所が進んで残す事実だ。",
              "天気の声は退屈そうだ。退屈な天気は、たいてい正直だ。ローワンは風の時刻を書き、十時過ぎに線を引く。前ではない。",
              "いま歩けば、一件は他人が開けられる引き出しで待つ。いま読めば、桟橋は、あとで何も見なかったと言う人で埋まる。",
              "一件と桟橋が、両方待っている。最初の一時間をどちらへ使うか、決めなければならない。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Walk the pier now",
                "ja": "いま桟橋を歩く"
              },
              "next": "A18_03",
              "set": {
                "A18.walkedPier": true
              }
            },
            {
              "text": {
                "en": "Read the old file first",
                "ja": "先に古い一件を読む"
              },
              "next": "A18_05",
              "set": {
                "A18.walkedPier": false
              }
            }
          ]
        },
        "A18_03": {
          "bg": "pier_dusk",
          "cast": [
            "rowan",
            "nell"
          ],
          "bgm": "night",
          "place": {
            "en": "Harbor Street",
            "ja": "ハーバー通り"
          },
          "text": {
            "en": [
              "The pier is dressed for a ceremony it has not earned. New rope. Old posts. Volunteers measuring where the bell will stand.",
              "The working path is still open. A crate truck is not due. The cold-store door is shut, and the padlock catches the last of the day.",
              "Nell Ward is locking the bakery side door. Flour is on her wrist. She sees the uniform and does not smile.",
              "The volunteers laugh when a length of rope is short. Ceremony makes people practical about inches and careless about years.",
              "Nell's key sticks. She does not ask Rowan to hold the door. He notices the not-asking and keeps his hands visible.",
              "\"If you are here about the bell,\" she says, \"my brother is not a bell.\""
            ],
            "ja": [
              "桟橋は、まだ得ていない式のために着飾っている。新しい綱。古い杭。鐘の立つ場所を測る手伝い。",
              "作業の道はまだ開いている。箱のトラックは来ない。冷蔵室の扉は閉じ、南京錠が昼の残りを受ける。",
              "ネル・ウォードがパン屋の横扉に鍵をかけている。手首に粉がある。制服を見て、笑わない。",
              "綱が短いと、手伝いは笑う。式典は、人を寸法には実務的にし、年月にはぞんざいにする。",
              "ネルの鍵が引っかかる。ローワンに扉を持ってくれとは頼まない。彼は頼まないことに気づき、手を見える位置に置く。",
              "「鐘のことで来たなら」と彼女は言う。「兄は鐘じゃない」"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Ask what she wants kept quiet",
                "ja": "何を伏せたいのか聞く"
              },
              "next": "A18_04",
              "set": {
                "A18.askedNell": true
              }
            },
            {
              "text": {
                "en": "Tell her only the route",
                "ja": "巡回の道順だけ伝える"
              },
              "next": "A18_06",
              "set": {
                "A18.askedNell": false
              }
            }
          ]
        },
        "A18_04": {
          "text": {
            "en": [
              "She looks at the ticket window, not at him.",
              "\"Ask Ned Pike why the punch is still clean on a ticket from a dead boy.\"",
              "Rowan waits for the object. She does not show him anything. Her hand stays in the apron pocket, closed.",
              "The ticket window is lit. Ned is not in it yet. Absence can be as loud as a smile.",
              "Rowan asks nothing about the pocket. A pocket that stays closed is a fact. Opening it by force would turn a sister into a witness who did not volunteer.",
              "She goes back inside. Rowan writes the sentence anyway. A sentence without the object is still a direction."
            ],
            "ja": [
              "彼女は彼ではなく、切符窓口を見る。",
              "「ネッド・パイクに聞いて。死んだ子の切符のパンチが、なぜまだきれいなのか」",
              "ローワンは物を待つ。彼女は何も見せない。手はエプロンのポケットに入ったまま、閉じている。",
              "切符窓口は灯っている。ネッドはまだいない。不在も、笑みと同じくらい大きく聞こえることがある。",
              "ローワンはポケットのことを聞かない。閉じたままのポケットは事実だ。力で開ければ、妹は志願していない証人になる。",
              "中へ戻る。ローワンはその一文を書く。物のない文でも、方向にはなる。"
            ]
          },
          "next": "A18_07"
        },
        "A18_05": {
          "bg": "office",
          "text": {
            "en": [
              "The file is thin. Jacket on the rail. No witness who will sign. Sgt. Pell's hand is neat.",
              "The typed finding says the boy went over in the dark. It does not say who found the jacket, or how long the rail had been wet.",
              "A weather note is stapled behind the finding. Wind advisory. Issued at 22:10. Cancelled at 23:20.",
              "The ferry was logged out at 23:47. The advisory was already dead.",
              "The file smells of the same damp as the office. Six years have not made the finding thicker.",
              "Rowan looks for a second signature and finds only the staple. He writes NO SECOND HAND. The sentence is plain. Plain sentences are the ones that survive a later argument.",
              "Rowan copies the cancelled time. He does not yet know what it costs. He knows only that a cancelled warning and a late log can sit in the same file and pretend not to see each other."
            ],
            "ja": [
              "一件は薄い。手すりの上着。署名する目撃者はいない。ペル巡査部長の字はきれいだ。",
              "タイプされた所見は、少年が暗がりで落ちたと言う。上着を誰が見つけたか、手すりがどれだけ濡れていたかは書かない。",
              "所見の裏に、天候の紙が留めてある。強風注意。二十二時十分発令。二十三時二十分解除。",
              "船の出港は二十三時四十七分と記録されている。注意報は、すでに死んでいた。",
              "一件は事務所と同じ湿りの匂いがする。六年経っても、所見は厚くなっていない。",
              "ローワンは二番目の署名を探し、留め金だけを見つける。第二の手なし、と書く。文は平たい。あとからの言い争いで残るのは、平たい文だ。",
              "ローワンは解除の時刻を写す。それが何の代価になるかは、まだ知らない。知っているのは、解除された警報と遅い記録が、同じ一件の中で互いを見ないふりができる、ということだけだ。"
            ]
          },
          "next": "A18_07"
        },
        "A18_06": {
          "text": {
            "en": [
              "He gives her the patrol route and the time of the bell. He does not ask about her brother.",
              "She nods as if he has told her the weather.",
              "\"Then keep your route,\" she says. \"I will keep mine.\"",
              "He keeps his voice at the volume of a route. She answers at the volume of a closed shop.",
              "After the door shuts, flour hangs in the air for a moment. Rowan does not write flour. He writes the time she went in.",
              "The bakery door shuts. Rowan writes only the route. The question he did not ask stays off the page."
            ],
            "ja": [
              "彼は巡回の道順と鐘の時刻を伝える。兄のことは聞かない。",
              "彼女は、天気を聞かされたように頷く。",
              "「じゃあ、あなたの道を守って」と彼女は言う。「わたしはわたしの道を守る」",
              "彼の声は道順の大きさに留まる。彼女は閉じた店の大きさで答える。",
              "扉が閉まったあと、粉が一瞬空気に残る。ローワンは粉とは書かない。彼女が入った時刻を書く。",
              "パン屋の扉が閉まる。ローワンは道順だけを書く。聞かなかった問いは、頁に載らない。"
            ]
          },
          "next": "A18_07"
        },
        "A18_07": {
          "bg": "pier_night",
          "cast": [
            "rowan"
          ],
          "text": {
            "en": [
              "Under the pier a figure moves where the public path ends. A coat. No lamp.",
              "The tide is low enough to show the wet ladder. Rowan hears water under the boards, and nothing that sounds like a person who wants to be found.",
              "The memorial volunteers are on the far side, arguing about rope. They are not looking down.",
              "The figure stops when Rowan stops. That is not proof of guilt. It is proof that someone below knows the sound of a uniform on boards.",
              "A gull cuts across the lamp. For a second the coat is only a darker piece of dark.",
              "His first thought is the easy one. Go down and see."
            ],
            "ja": [
              "桟橋の下、公道の尽きるところで人影が動く。コート。灯はない。",
              "潮は低く、濡れた梯子が見える。板の下で水が鳴る。見つかれたい人間の音はしない。",
              "慰霊の手伝いは向こうで、綱のことで言い合っている。下は見ていない。",
              "ローワンが止まると、人影も止まる。罪の証明ではない。下の誰かが、板の上の制服の音を知っているという証明だ。",
              "鴎が灯を横切る。一瞬、コートは暗がりのより暗い一片でしかない。",
              "最初に浮かぶのは、楽な考えだ。降りて確かめる。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Go under the pier alone",
                "ja": "ひとりで桟橋の下へ降りる"
              },
              "next": "A18_BE1"
            },
            {
              "text": {
                "en": "Call it in and stay on the path",
                "ja": "連絡して道に残る"
              },
              "next": "A18_08"
            }
          ],
          "sfx": "gull"
        },
        "A18_08": {
          "sfx": "door",
          "text": {
            "en": [
              "Rowan calls the office and stays where the path is lit. He gives the time, the place, and the fact that he has not gone down.",
              "The figure is gone before the second unit answers. What remains is a smear of cold water on the ladder and a smell of rope.",
              "Rowan writes the time. 18:41.",
              "The second unit asks if he wants a search of the ladder. Rowan says the ladder is wet and the path is the report.",
              "Ned's wave is practiced. Rowan writes PRACTICED and then crosses it out. Behavior can wait until he has heard the man speak.",
              "Ned Pike is in the ticket window, counting unsold memorial cards. He lifts a hand as if they are friends."
            ],
            "ja": [
              "ローワンは事務所へ連絡し、道の明るいところに残る。時刻と場所と、降りていないことを伝える。",
              "二番手が応答する前に、人影は消えている。残っているのは、梯子の冷たい水の跡と、綱の匂いだけだ。",
              "ローワンは時刻を書く。十八時四十一分。",
              "二番手は、梯子を探すかと聞く。ローワンは、梯子は濡れていて、報告は道だと言う。",
              "ネッドの手振りは練習されている。ローワンは練習済みと書き、消す。態度は、男が話すのを聞いてからでいい。",
              "ネッド・パイクが切符窓口で、売れ残りの慰霊カードを数えている。友人であるかのように、手を上げる。"
            ]
          },
          "next": "A18_END"
        },
        "A18_BE1": {
          "bg": "under",
          "bgm": "tense",
          "cast": [],
          "text": {
            "en": [
              "The ladder is wet. The second rung is not a rung. Rowan catches the post and keeps the notebook, and loses the radio to the water.",
              "Under the boards the coat is already gone. What he has instead is a wet uniform and no witness to the minute he left the path.",
              "By the time he climbs back, the figure has had the length of the pier to leave.",
              "The water takes the radio with a small, ordinary sound. Ordinary is worse. It means the night will not even mark the mistake as dramatic.",
              "When he reaches the path again, the memorial rope is still being measured. No one looks down. That, too, is a kind of finding.",
              "The memorial order is still in his pocket. The night is no longer his to keep quiet."
            ],
            "ja": [
              "梯子は濡れている。二段目は、段ではない。ローワンは杭を掴み、手帳は残し、無線を水に落とす。",
              "板の下で、コートはもういない。代わりにあるのは濡れた制服と、道を離れた一分の証人の不在だ。",
              "這い上がる頃には、人影は桟橋の長さぶん逃げている。",
              "水は小さく普通の音で無線を取る。普通のほうが悪い。夜は、その失敗を劇的だと記してくれない。",
              "道へ戻ると、慰霊の綱はまだ測られている。誰も下を見ない。それも所見の一種だ。",
              "慰霊の指示書はまだポケットにある。夜を静かに保つ役は、もう彼のものではない。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "A constable who goes under the pier alone gives the dark the first report.",
            "ja": "ひとりで桟橋の下へ降りる巡査は、最初の報告を暗がりに渡す。"
          }
        },
        "A18_END": {
          "text": {
            "en": [
              "19:00 is close. The ticket window will still be lit.",
              "Ned's wave is still in the corner of Rowan's eye. A friendly hand is not a statement.",
              "He checks the notebook for the cancelled advisory and the sentence about a clean punch, if he has it. Two small facts. Enough to walk toward a window.",
              "Rowan decides that one thing at a time now includes the man behind the glass."
            ],
            "ja": [
              "十九時が近い。切符窓口は、まだ灯っているだろう。",
              "ネッドの手振りが、まだローワンの視界の端にある。親しい手は、供述ではない。",
              "手帳で、解除された注意報と、持っていればきれいなパンチの一文を確かめる。小さな事実が二つ。窓口へ歩くには足りる。",
              "ローワンは決める。一度に一つ、の中に、いまは硝子の向こうの男も入る。"
            ]
          },
          "end": true
        }
      }
    },
    "A19": {
      "id": "A19",
      "protagonist": "A",
      "hour": 19,
      "title": {
        "en": "The window",
        "ja": "窓口"
      },
      "summary": {
        "en": "Ned Pike is selling memorial cards. Rowan asks about a punch.",
        "ja": "ネッド・パイクは慰霊カードを売っている。ローワンはパンチのことを聞く。"
      },
      "start": "A19_01",
      "nodes": {
        "A19_01": {
          "bg": "window",
          "bgm": "tense",
          "cast": [
            "rowan",
            "ned"
          ],
          "place": {
            "en": "Ticket window",
            "ja": "切符窓口"
          },
          "text": {
            "en": [
              "Ned Pike has a stack of memorial cards and a punch that still works. He demonstrates it on a blank, cheerful as a shopkeeper.",
              "The blank comes out with a clean hole. Ned holds it up as if a working tool were a character reference.",
              "\"Constable. Come to keep us decent?\"",
              "Rowan looks at the punch, then at Ned's hands. They are clean. The window ledge is not. Old ticket dust sits in the groove where stubs used to slide.",
              "Memorial cards smell of fresh ink. The punch smells of oil. Ned wants both smells to stand for a town that has moved on.",
              "Rowan buys nothing yet. Buying would make him a customer, and a customer is easier to dismiss than a constable.",
              "Behind the glass, the old sailing board is gone. In its place is a card that says the route will be offered after the bell."
            ],
            "ja": [
              "ネッド・パイクには慰霊カードの束と、まだ動くパンチがある。白紙で実演する。店主のように陽気だ。",
              "白紙にはきれいな穴が開く。ネッドは、動く道具が人物証明であるかのように掲げる。",
              "「巡査。おれたちを行儀よくしに来たのか」",
              "ローワンはパンチを見て、ネッドの手を見る。手はきれいだ。窓口の縁は、そうではない。半券が滑っていた溝に、古い切符の粉が残っている。",
              "慰霊カードは新しいインクの匂いがする。パンチは油の匂いがする。ネッドは両方の匂いに、前へ進んだ町を代表させたい。",
              "ローワンはまだ何も買わない。買えば客になる。客は、巡査より退けやすい。",
              "硝子の向こうから、古い出港の掲示は消えている。代わりに、鐘のあとで航路を出す、というカードがある。"
            ]
          },
          "next": "A19_02"
        },
        "A19_02": {
          "if": "B18.toldIvy",
          "then": "A19_03",
          "else": "A19_04"
        },
        "A19_03": {
          "text": {
            "en": [
              "Ivy Bell crossed the street ten minutes ago and said, without being asked, that Eli bought rolls and meant to eat them on the far side.",
              "She also said Ned was on the window that night. Rowan keeps both sentences. He spends only one.",
              "Ivy's sentence about rolls is domestic. Domestic facts are harder to laugh off on a pier.",
              "Rowan does not write Eli's appetite into the question he is about to ask. Appetite is not a punch.",
              "Rowan does not mention Ivy. He mentions the punch."
            ],
            "ja": [
              "十分前、アイビー・ベルが通りを渡り、聞かれていないのに言った。イーライはロールを買い、向こう岸で食べるつもりだった。",
              "あの夜、窓口にいたのはネッドだとも言った。ローワンは両方の文を残す。使うのは一つだけだ。",
              "ロールについてのアイビーの文は家庭的だ。家庭的な事実は、桟橋で笑い飛ばしにくい。",
              "ローワンは、これからする質問にイーライの食欲を書かない。食欲はパンチではない。",
              "ローワンはアイビーの名を出さない。パンチの話をする。"
            ]
          },
          "next": "A19_05"
        },
        "A19_04": {
          "text": {
            "en": [
              "No one has given Rowan a ticket. He has only the file and the cancelled advisory.",
              "The cancelled time sits in the notebook under the memorial order. It is not an accusation. It is a narrow place to stand.",
              "Without a ticket in someone else's hand, he has to keep the question smaller than the suspicion.",
              "Small questions are not weak. They are the ones a smiling man answers before he has chosen a larger lie.",
              "It is enough to ask a narrow question."
            ],
            "ja": [
              "誰もローワンに切符を渡していない。手元にあるのは一件と、解除された注意報だけだ。",
              "解除の時刻は、手帳の慰霊指示の下にある。告発ではない。狭く立てる場所だ。",
              "他人の手に切符がなければ、問いは疑いより小さく保たなければならない。",
              "小さい問いは弱くない。笑う男が、より大きな嘘を選ぶ前に答えてしまう問いだ。",
              "狭い質問をするには、それで足りる。"
            ]
          },
          "next": "A19_05"
        },
        "A19_05": {
          "text": {
            "en": [
              "\"On sailing 1147,\" Rowan says, \"did every passenger get a punched ticket?\"",
              "Ned smiles. \"If they boarded.\"",
              "Ned's if they boarded is neat enough to hang beside the memorial cards.",
              "Rowan watches the punch, not the mouth. Hands tell him whether a sentence is finished.",
              "The answer is shaped like a door that opens only one way. Rowan writes the smile down as behavior, not as fact."
            ],
            "ja": [
              "「便1147で」とローワンは言う。「乗った客は全員、パンチされた切符を持っていたか」",
              "ネッドは笑う。「乗ったならな」",
              "ネッドの乗ったなら、は、慰霊カードの横に掛けられるほど整っている。",
              "ローワンは口ではなくパンチを見る。文が終わったかどうかは、手が教える。",
              "答えは、一方にしか開かない扉の形をしている。ローワンは笑みを、事実ではなく態度として書く。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Press him on the early horn",
                "ja": "早い汽笛を問い詰める"
              },
              "next": "A19_06",
              "set": {
                "A19.pressedNed": true
              }
            },
            {
              "text": {
                "en": "Leave with the smile",
                "ja": "笑顔のまま離れる"
              },
              "next": "A19_07",
              "set": {
                "A19.pressedNed": false
              }
            }
          ]
        },
        "A19_06": {
          "text": {
            "en": [
              "\"The advisory was cancelled at 23:20. Why would a boat leave before 23:47?\"",
              "Ned's smile stays. His hand covers the punch.",
              "\"Ask the captain. I sold cards.\"",
              "He does not say he sold tickets. Rowan notices the smaller noun and writes it.",
              "The cancelled advisory is a public fact. Ned cannot call the weather a rumor.",
              "When the hand covers the punch, Rowan writes COVERED. He does not write guilty.",
              "It is not an answer. It is a direction. Rowan writes both."
            ],
            "ja": [
              "「注意報は二十三時二十分に解除された。なぜ船が二十三時四十七分より前に出る」",
              "ネッドの笑みは残る。手がパンチを覆う。",
              "「船長に聞け。おれはカードを売ってた」",
              "切符を売ったとは言わない。ローワンは、より小さい名詞に気づき、書く。",
              "解除された注意報は公の事実だ。ネッドは天気を噂とは呼べない。",
              "手がパンチを覆うと、ローワンは覆った、と書く。有罪とは書かない。",
              "答えではない。方向だ。ローワンは両方書く。"
            ]
          },
          "next": "A19_08"
        },
        "A19_07": {
          "text": {
            "en": [
              "Rowan buys a memorial card he does not want. Ned punches it, neat and late.",
              "\"See?\" Ned says. \"Still works.\"",
              "A punched card proves only that a punch still works.",
              "The memorial card is cheap. The demonstration is not. Ned wants the constable to leave with a hole in paper and no hole in the story.",
              "Rowan leaves the card where a tourist would forget it. Ned's decision not to pick it up is also a kind of tidiness.",
              "Rowan pays and leaves the card on the ledge. Ned does not pick it up."
            ],
            "ja": [
              "ローワンは欲しくない慰霊カードを買う。ネッドはそれを、きれいに、遅れてパンチする。",
              "「ほら」とネッドは言う。「まだ動く」",
              "パンチされたカードが証明するのは、パンチがまだ動くことだけだ。",
              "慰霊カードは安い。実演は安くない。ネッドは、紙に穴があり話に穴がない状態で巡査に去ってほしい。",
              "ローワンは、観光客が忘れる場所にカードを残す。ネッドが拾わないことも、整頓の一種だ。",
              "ローワンは払い、カードを縁に残す。ネッドは拾わない。"
            ]
          },
          "next": "A19_08"
        },
        "A19_08": {
          "bg": "pier_night",
          "cast": [
            "rowan",
            "pike"
          ],
          "text": {
            "en": [
              "Harlan Pike is measuring rope for the bell. He greets Rowan by rank.",
              "The rope is new. Pike runs it through his hands as if length were a moral quality.",
              "\"If my nephew said something foolish, he is tired. Tonight matters to the town.\"",
              "Pike measures rope the way some men measure loyalty: by length, and by whether it holds when pulled.",
              "The volunteers step back without being asked. Rank still clears a small circle on this pier.",
              "Rowan has not told Pike what Ned said. Pike has supplied the nephew anyway."
            ],
            "ja": [
              "ハーラン・パイクが鐘のための綱を測っている。階級でローワンに挨拶する。",
              "綱は新しい。パイクは、長さが道徳であるかのように手を通す。",
              "「甥が愚かなことを言ったなら、疲れているのだ。今夜は町にとって大事だ」",
              "パイクは綱を、ある種の男が忠誠を測るように測る。長さで、そして引いたときに持つかどうかで。",
              "手伝いは頼まれずに下がる。この桟橋では、階級がまだ小さな円を空ける。",
              "ローワンは、ネッドが何を言ったかをパイクに伝えていない。パイクは、それでも甥を出した。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Accuse Pike of changing the log",
                "ja": "帳簿を変えたとパイクを責める"
              },
              "next": "A19_BE1"
            },
            {
              "text": {
                "en": "Ask only for the captain's hour",
                "ja": "船長の時間だけ聞く"
              },
              "next": "A19_09"
            }
          ]
        },
        "A19_09": {
          "text": {
            "en": [
              "Pike says Tom Rusk will be aboard from twenty hundred, checking lines.",
              "\"Ask him about weather. Captains like weather. It does not accuse anyone.\"",
              "Twenty hundred is a clean hour. Pike likes clean hours. They arrive looking like cooperation.",
              "Rowan writes TOM 20:00 and does not write the advice about weather.",
              "Rowan thanks him for the hour and not for the advice. Advice from an owner is still an owner speaking."
            ],
            "ja": [
              "パイクは、トム・ラスクが二十時から船にいて綱を見ると言う。",
              "「天気を聞け。船長は天気が好きだ。誰も責めない」",
              "二十時はきれいな時刻だ。パイクはきれいな時刻が好きだ。協力の顔をして着く。",
              "ローワンはトム二十時と書き、天気についての助言は書かない。",
              "ローワンは時間に礼を言い、助言には言わない。持ち主の助言は、まだ持ち主の言葉だ。"
            ]
          },
          "next": "A19_END"
        },
        "A19_BE1": {
          "bgm": "tense",
          "text": {
            "en": [
              "Rowan says the log was changed. He has no page in his hand.",
              "Pike listens, then calls the harbor office while Rowan is still standing there. The memorial order is rewritten in one sentence: Constable Hale is to remain off the pier until the bell.",
              "Volunteers hear the new sentence before Rowan does. The pier becomes a place he is not allowed to finish walking.",
              "The new order arrives faster than any boat. Paper moves well in this town when the company wants it to.",
              "Rowan still has the notebook. A notebook that cannot be opened on the pier is only a private weight.",
              "A true sentence, spoken without the paper that makes it usable, becomes a charge against the speaker."
            ],
            "ja": [
              "ローワンは帳簿が変えられたと言う。手に頁はない。",
              "パイクは聞き、ローワンがまだそこに立っているうちに港事務所へ電話する。慰霊の指示は一文に書き換えられる。ヘイル巡査は鐘まで桟橋に上がるな。",
              "手伝いのほうが、ローワンより先に新しい一文を聞く。桟橋は、歩き終えられない場所になる。",
              "新しい指示は、どの船より早く届く。会社が望めば、この町で紙はよく動く。",
              "ローワンにはまだ手帳がある。桟橋で開けない手帳は、私的な重さでしかない。",
              "使える紙のないまま口にされた真実の文は、話した者への咎になる。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "Do not accuse a log without the page that disagrees with it.",
            "ja": "食い違う頁なしに、帳簿を責めてはいけない。"
          }
        },
        "A19_END": {
          "text": {
            "en": [
              "19:48. The Star shows a single cabin light.",
              "Rowan puts the unpunched question in the notebook under the cancelled advisory. Two times. One boat.",
              "The cabin light is small. A man who is about to be asked about weather will see the uniform coming and decide how much of the night he still works for.",
              "The captain's hour is twenty hundred. Until then the notebook has to be enough."
            ],
            "ja": [
              "十九時四十八分。スターに船室の灯が一つ点く。",
              "ローワンは穴のない問いを、解除された注意報の下に書く。時刻が二つ。船は一艘。",
              "船室の灯は小さい。これから天候を聞かれる男は、制服が来るのを見て、まだ夜のどこまで働いているかを決める。",
              "船長の時間は二十時だ。それまで、手帳で足りなければならない。"
            ]
          },
          "end": true
        }
      }
    },
    "A20": {
      "id": "A20",
      "protagonist": "A",
      "hour": 20,
      "title": {
        "en": "Weather",
        "ja": "天候"
      },
      "summary": {
        "en": "The captain will talk about weather. Rowan asks what weather cannot hide.",
        "ja": "船長は天候の話ならする。ローワンは、天候が隠せないことを聞く。"
      },
      "start": "A20_01",
      "nodes": {
        "A20_01": {
          "bg": "ferry",
          "bgm": "night",
          "cast": [
            "rowan",
            "tom"
          ],
          "place": {
            "en": "Marrow Star",
            "ja": "マロウ・スター"
          },
          "text": {
            "en": [
              "Tom Rusk is coiling a line that does not need coiling. He nods at the uniform.",
              "The Star is tied, dark except for one cabin light. The deck smells of rope and old paint. No passengers. No crate.",
              "\"Pike said you would ask about weather.\"",
              "The gangway flexes under Rowan's boots. The Star is older than the memorial rope and less interested in being sold than the owner is.",
              "Tom's hands keep working. A captain who stops coiling has to look at the man asking.",
              "\"Then we can start there,\" Rowan says."
            ],
            "ja": [
              "トム・ラスクは、巻く必要のない綱を巻いている。制服に頷く。",
              "スターは舫われ、船室の灯が一つあるだけで暗い。甲板は綱と古い塗料の匂いがする。客はいない。箱もない。",
              "「パイクが、天候のことを聞くと言っていた」",
              "歩み板がローワンの靴の下でしなる。スターは慰霊の綱より古く、売られることには持ち主ほど興味がない。",
              "トムの手は動き続ける。巻くのをやめた船長は、聞く男を見なければならない。",
              "「なら、そこから始められる」とローワンは言う。"
            ]
          },
          "next": "A20_02"
        },
        "A20_02": {
          "text": {
            "en": [
              "Tom says the advisory died at 23:20 that night. He says the owner still wanted the boat gone before the published minute, because a crate had to meet a truck on the far side.",
              "He does not look at Rowan while he says truck. He looks at the water, where a truck cannot stand.",
              "Weather is the door Tom is willing to open. Behind it he has already put a truck, a crate, and an order.",
              "Rowan does not thank him for the weather. He writes 23:20 again, as if the second writing could make the cancellation heavier.",
              "\"I left when I was ordered. I logged what dispatch confirmed. That is the job.\""
            ],
            "ja": [
              "トムは、その夜の注意報は二十三時二十分に消えたと言う。それでも持ち主は、公表の時刻より前に船を出したかった。箱が向こう岸でトラックと会わなければならなかったからだ。",
              "トラックと言うあいだ、ローワンを見ない。水を見る。トラックは水に立てない。",
              "天候は、トムが開けてもよい扉だ。その奥に、彼はすでにトラックと箱と命令を置いている。",
              "ローワンは天候に礼を言わない。二十三時二十分をもう一度書く。二度書けば、解除が重くなるみたいに。",
              "「命じられたときに出た。通信が確認したことを記録した。それが仕事だ」"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Ask about the crate",
                "ja": "箱のことを聞く"
              },
              "next": "A20_03",
              "set": {
                "A20.askedCrate": true
              }
            },
            {
              "text": {
                "en": "Ask only who ordered the early leaving",
                "ja": "早い出港を命じた者だけを聞く"
              },
              "next": "A20_04",
              "set": {
                "A20.askedCrate": false
              }
            }
          ]
        },
        "A20_03": {
          "text": {
            "en": [
              "Tom looks at the water.",
              "\"Unmarked. Ned brought it down. I asked no more than that. At the bar the lashings failed. We lost it. The splash you may have heard, if anyone recorded the pier, was cargo.\"",
              "Rowan writes CARGO. He does not write a body. The captain has not offered one.",
              "Tom's account stops at the bar. He does not describe the far shore. A lost crate has an end. A locked room, if he knows of one, does not get a sentence.",
              "Rowan asks whether the crate was on the manifest. Tom says the manifest was dispatch's paper. The sentence is true and incomplete, which is how captains survive owners.",
              "He does not yet write a name beside the cold store."
            ],
            "ja": [
              "トムは水を見る。",
              "「印なし。ネッドが降ろしてきた。それ以上は聞かなかった。浅瀬で縛りが切れた。落とした。桟橋を録った者がいるなら、聞こえたかもしれない水音は、荷だった」",
              "ローワンは荷、と書く。人とは書かない。船長は人を差し出していない。",
              "トムの話は浅瀬で止まる。向こう岸は語らない。失われた箱には終わりがある。鍵のかかった部屋を知っているとしても、文にはならない。",
              "ローワンは、箱が積荷表にあったかと聞く。トムは、積荷表は通信の紙だと言う。文は本当で、不完全だ。船長が持ち主のもとで生き残るやり方だ。",
              "冷蔵室の横に、まだ名は書かない。"
            ]
          },
          "next": "A20_05"
        },
        "A20_04": {
          "text": {
            "en": [
              "\"Harlan told me to leave,\" Tom says. \"He said dispatch would write the public time. I did not argue. Work was scarce.\"",
              "Rowan asks whether the published minute was already on the board when the lines came off. Tom says the board was not his job.",
              "Work was scarce. Rowan writes that too. Scarcity is not a defense. It is a reason a man can live with.",
              "The published minute, Tom says, belonged to the board and the book. He kept the boat. Other people kept the story.",
              "Rowan writes the owner's name and leaves the crate for another hour."
            ],
            "ja": [
              "「ハーランが出ろと言った」とトムは言う。「通信が公表の時刻を書くと言った。逆らわなかった。仕事が少なかった」",
              "ローワンは、綱が外れたとき公表の一分がすでに掲示にあったかと聞く。トムは、掲示は自分の仕事ではないと言う。",
              "仕事が少なかった。ローワンはそれも書く。少なさは弁護ではない。人が生きていける理由だ。",
              "公表の一分は、掲示と帳簿のものだった、とトムは言う。彼は船を持った。話は、別の人たちが持った。",
              "ローワンは持ち主の名を書き、箱は別の時間に残す。"
            ]
          },
          "next": "A20_05"
        },
        "A20_05": {
          "text": {
            "en": [
              "The hold is open for inspection. Tom says the memorial volunteers asked to see that the boat is clean enough to sell.",
              "A search without a reason will look like a raid on a memorial night.",
              "The open hold is an invitation with no witness attached. Rowan has already learned what a path without a witness costs.",
              "Tom does not stop him with a hand. He stops him with the sentence about the volunteers. That is enough of a warning if Rowan is still keeping one thing at a time.",
              "Rowan can see the ladder down. Seeing is not the same as going."
            ],
            "ja": [
              "船倉は点検のために開いている。トムは、慰霊の手伝いが、売れるほど船がきれいか見たいと言った、と言う。",
              "理由のない捜索は、慰霊の夜の踏み込みに見える。",
              "開いた船倉は、証人のつかない招きだ。証人のない道の代価は、ローワンはもう学んでいる。",
              "トムは手で止めない。手伝いについての文で止める。一度に一つをまだ守っているなら、警告としてはそれで足りる。",
              "ローワンには下りる梯子が見える。見えることと、行くことは同じではない。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Search the hold alone",
                "ja": "一人で船倉を探す"
              },
              "next": "A20_BE1"
            },
            {
              "text": {
                "en": "Thank him and leave the boat",
                "ja": "礼を言って船を降りる"
              },
              "next": "A20_06"
            }
          ]
        },
        "A20_06": {
          "bg": "pier_night",
          "cast": [
            "rowan"
          ],
          "text": {
            "en": [
              "On the pier the cold-store lock catches the lamp. Rowan tries nothing. A lock is a fact. Opening it needs a better fact.",
              "He writes the cabin light, the captain's hour, and the question he chose to ask. The notebook is getting heavier than the order.",
              "The padlock is bright where hands have touched it recently. A lock that is checked often is a lock someone still fears.",
              "Rowan writes NEW LOCK, OLD DOOR. He does not try the hasp. Trying would make him the man who touched company property on a memorial night."
            ],
            "ja": [
              "桟橋で、冷蔵室の錠が灯を受ける。ローワンは何もしない。錠は事実だ。開けるには、よりよい事実が要る。",
              "船室の灯、船長の時間、自分が選んで聞いた問いを書く。手帳は、指示書より重くなっていく。",
              "南京錠は、最近手が触れたところだけ明るい。よく確かめられる錠は、まだ誰かが恐れている錠だ。",
              "ローワンは新しい錠、古い扉、と書く。掛け金には触れない。触れれば、慰霊の夜に会社の物に触れた男になる。"
            ]
          },
          "next": "A20_END"
        },
        "A20_BE1": {
          "bg": "ferry",
          "bgm": "tense",
          "text": {
            "en": [
              "Rowan goes below without a witness. Pike arrives with two deckhands and a sentence about trespass on a working vessel.",
              "The crate is gone. The hold is ordinary. Ordinary is what a hold looks like after six years.",
              "The constable is walked off the boat in front of the memorial volunteers.",
              "The hold smells of diesel and wet rope. There is no crate. There is only the sound of Pike's shoes on the ladder, arriving exactly when a search becomes a scene.",
              "Rowan understands, too late, that the open hatch was not carelessness. It was a door left ready for a constable who liked to see for himself.",
              "After that, no one on the pier will answer him plainly."
            ],
            "ja": [
              "ローワンは証人なしで下へ降りる。パイクが甲板員を二人連れて来て、稼働中の船への侵入という一文を言う。",
              "箱はない。船倉は普通だ。普通とは、六年後の船倉の顔だ。",
              "巡査は、慰霊の手伝いの前で船から降ろされる。",
              "船倉は軽油と濡れた綱の匂いがする。箱はない。あるのは、捜索が場面になるちょうどそのときに来る、梯子のパイクの靴音だけだ。",
              "ローワンは遅れて分かる。開いたハッチは不注意ではない。自分の目で見たがる巡査のために、用意された扉だった。",
              "そのあと、桟橋の誰も、彼にまっすぐ答えない。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "A hold with nothing left in it will still hold a constable who enters without a reason.",
            "ja": "何も残っていない船倉でも、理由なく入った巡査は留められる。"
          }
        },
        "A20_END": {
          "text": {
            "en": [
              "20:51. Dispatch still has a lamp.",
              "Rowan wants the page that agrees with the captain, or the page that does not.",
              "The dispatch lamp is a small square above the pier. Rowan walks toward it with the captain's sentences still wet in the notebook.",
              "A captain's sentence and a dispatch page have to meet before either one can be used."
            ],
            "ja": [
              "二十時五十一分。通信室には、まだ灯がある。",
              "ローワンは、船長と一致する頁か、一致しない頁が欲しい。",
              "通信室の灯は、桟橋の上の小さな四角だ。ローワンは、船長の文がまだ手帳で乾かないうちに、そこへ歩く。",
              "船長の文と通信の頁は、どちらも使う前に、出会わなければならない。"
            ]
          },
          "end": true
        }
      }
    },
    "A21": {
      "id": "A21",
      "protagonist": "A",
      "hour": 21,
      "title": {
        "en": "The lock",
        "ja": "錠"
      },
      "summary": {
        "en": "The cold store can be opened if the night has earned a reason.",
        "ja": "夜が理由を得ていれば、冷蔵室は開けられる。"
      },
      "start": "A21_01",
      "keepOut": {
        "cond": "C20.showedPencil||A20.askedCrate",
        "hint": {
          "en": "The store stays shut until the pencil line or the lost crate gives a reason to open it.",
          "ja": "鉛筆の行か、失われた箱が開ける理由を出すまで、部屋は閉じたままになる。"
        }
      },
      "nodes": {
        "A21_01": {
          "bg": "store",
          "bgm": "tense",
          "cast": [
            "rowan"
          ],
          "sfx": "step",
          "place": {
            "en": "Cold store",
            "ja": "冷蔵室"
          },
          "text": {
            "en": [
              "Ned has the key ring. Pike has the spare. Rowan has a reason now, and a reason is not yet a right.",
              "The padlock is newer than the door. Rowan writes that. A new lock on an old door is a sentence.",
              "He asks for the store to be opened before the bell, with a witness.",
              "The store door sweats a thin line of cold onto the boards. Rowan stands where the lamp reaches the lock and not where a volunteer can call this a raid.",
              "A reason, in his notebook, is now a page: pencil or crate, and a captain who will stand still long enough to see a door open.",
              "Tom is still aboard. A captain is a witness the pier will recognize."
            ],
            "ja": [
              "ネッドが鍵束を持つ。パイクが予備を持つ。ローワンにはいま理由がある。理由は、まだ権利ではない。",
              "南京錠は扉より新しい。ローワンはそれを書く。古い扉の新しい錠は、一文だ。",
              "鐘の前に、証人つきで部屋を開けるよう求める。",
              "冷蔵室の扉は、板へ細い冷たさを汗のように出す。ローワンは、灯が錠に届く場所に立ち、手伝いが踏み込みと呼べる場所には立たない。",
              "手帳の中で、理由はいまや一頁だ。鉛筆か箱か、そして扉が開くのを見るあいだ立っていられる船長。",
              "トムはまだ船にいる。船長は、桟橋が認める証人だ。"
            ]
          },
          "next": "A21_02"
        },
        "A21_02": {
          "text": {
            "en": [
              "Tom can be called down from the Star. A witness is slower than a broken lock, and slower is what a record needs."
            ],
            "ja": [
              "トムをスターから呼べる。証人は壊れた錠より遅い。記録が必要とするのは、その遅さだ。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Open it with Tom as witness",
                "ja": "トムを証人にして開ける"
              },
              "next": "A21_03",
              "set": {
                "A21.openedStore": true
              }
            },
            {
              "text": {
                "en": "Force the lock alone",
                "ja": "一人で錠をこじ開ける"
              },
              "next": "A21_BE1",
              "set": {
                "A21.openedStore": false
              }
            }
          ]
        },
        "A21_03": {
          "bg": "store_in",
          "cast": [
            "rowan",
            "tom"
          ],
          "sfx": "lock",
          "text": {
            "en": [
              "The air inside is ordinary cold. The walls are not ordinary. Someone has scratched numbers at shoulder height.",
              "The numbers are a time. Rowan photographs them before he lets himself read them as a name.",
              "Tom swears once, quietly. \"I was told the boy boarded.\"",
              "The room is empty of cargo. Emptiness is not innocence. Someone cleaned this place and left the one thing cleaning could not take: a time written where a boy could reach.",
              "Rowan does not say Eli. He says shoulder height, and the minute, and the fact that the door was locked from outside. Tom looks at the wall and then at the pier, as if the boat might still be waiting for an order that was never honest.",
              "The photograph is for the notebook. The wall itself stays. A scratch that is moved becomes a claim.",
              "Rowan photographs the scratch and does not say the name yet."
            ],
            "ja": [
              "中の空気は、普通の冷たさだ。壁は普通ではない。肩の高さに、誰かが数字を引っかいている。",
              "数字は時刻だ。ローワンは、それを名として読む前に撮る。",
              "トムは一度だけ、静かに悪態をつく。「あの子は乗ったと聞いた」",
              "部屋に荷はない。空虚は潔白ではない。誰かがここを洗い、洗いでは取れないものを一つ残した。少年の手が届く場所に書かれた時刻だ。",
              "ローワンはイーライとは言わない。肩の高さ、一分、そして扉が外から施錠されていたことを言う。トムは壁を見て、それから桟橋を見る。船がまだ、正直でなかった命令を待っているかのように。",
              "写真は手帳のためだ。壁そのものは残る。動かされた傷は、主張になる。",
              "ローワンは引っかき傷を撮り、まだ名は言わない。"
            ]
          },
          "next": "A21_04"
        },
        "A21_04": {
          "cast": [
            "rowan",
            "ned"
          ],
          "text": {
            "en": [
              "Ned arrives with the spare key and a face ready for outrage.",
              "\"That room is company property,\" he says. \"Tonight is a memorial.\"",
              "Ned's outrage arrives before his questions. Men who arrive with outrage first usually already know what the room contains.",
              "Rowan asks who held the key six years ago. Ned says company property again. The repetition is useful. A repeated noun is a place a later question can stand.",
              "Rowan can hold him on the pier until the bell, or let him walk back to the window."
            ],
            "ja": [
              "ネッドが予備鍵と、怒る用意のできた顔で来る。",
              "「あの部屋は会社の物だ」と彼は言う。「今夜は慰霊だ」",
              "ネッドの怒りは、質問より先に着く。怒りを先に持ってくる男は、たいてい部屋に何があるかをすでに知っている。",
              "ローワンは、六年前に鍵を持っていたのは誰かと聞く。ネッドはまた会社の物だと言う。繰り返しは使える。繰り返された名詞は、あとの問いが立てる場所だ。",
              "ローワンは、鐘まで彼を桟橋に留めることも、窓口へ歩いて戻すこともできる。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Hold Ned until the bell",
                "ja": "鐘までネッドを留める"
              },
              "next": "A21_05",
              "set": {
                "A21.heldNed": true
              }
            },
            {
              "text": {
                "en": "Let him return to the window",
                "ja": "窓口へ戻す"
              },
              "next": "A21_06",
              "set": {
                "A21.heldNed": false
              }
            }
          ]
        },
        "A21_05": {
          "text": {
            "en": [
              "Ned calls it a memorial outrage. Rowan calls it a hold for questioning. Tom stays as witness.",
              "The key ring goes into an evidence bag that is only a paper sack from the bakery. It will do.",
              "The bakery sack is ridiculous and therefore honest. Rowan writes the contents: keys, count, time.",
              "Ned looks at the open door as if the wall might speak before he can. Rowan does not help the wall. The wall has already done its work.",
              "Ned looks at the open door and stops talking. Silence from him is new. Rowan writes the time."
            ],
            "ja": [
              "ネッドは慰霊への暴挙だと言う。ローワンは事情聴取のための留め置きだと言う。トムは証人として残る。",
              "鍵束は、パン屋の紙袋でしかない証拠袋に入る。それで足りる。",
              "パン屋の袋は滑稽で、だから正直だ。ローワンは中身を書く。鍵、数、時刻。",
              "ネッドは、壁が自分より先に話すかもしれないという顔で開いた扉を見る。ローワンは壁を助けない。壁はもう仕事を終えている。",
              "ネッドは開いた扉を見て、話すのをやめる。彼の沈黙は新しい。ローワンは時刻を書く。"
            ]
          },
          "next": "A21_END"
        },
        "A21_06": {
          "text": {
            "en": [
              "Ned smiles and leaves. The open door remains. So does the chance that the window will close around a better story before 23:47.",
              "Rowan does not chase him. A chase on a memorial pier becomes the story the volunteers repeat.",
              "Ned's smile returns on the third step away. A smile that returns that quickly was never gone. It was only waiting for the door to be someone else's problem.",
              "Rowan writes LET WALK. The sentence feels unfinished. Unfinished is still better than a chase the volunteers can retell."
            ],
            "ja": [
              "ネッドは笑って去る。開いた扉は残る。二十三時四十七分の前に、窓口がより都合のいい話で閉じる余地も残る。",
              "ローワンは追わない。慰霊の桟橋での追跡は、手伝いが繰り返す話になる。",
              "三歩離れたところで、ネッドの笑みが戻る。そんなに早く戻る笑みは、消えていなかった。扉が他人の問題になるのを待っていただけだ。",
              "ローワンは歩かせた、と書く。文は未完に感じる。未完でも、手伝いが語り直せる追跡よりはいい。"
            ]
          },
          "next": "A21_END"
        },
        "A21_BE1": {
          "bgm": "tense",
          "text": {
            "en": [
              "The lock breaks. So does the chain of custody. Pike arrives and finds a constable inside a company room with no witness.",
              "The scratch is called vandalism. Rowan is removed from the pier. The store is locked with a newer lock.",
              "The broken lock lies on the boards like a small confession that points the wrong way.",
              "Pike does not look at the wall. He looks at the constable's hands. The night rearranges itself around that preference.",
              "What the wall held is now a claim about a broken door."
            ],
            "ja": [
              "錠が壊れる。証拠の連鎖も壊れる。パイクが来て、証人のいない会社の部屋の中に巡査を見つける。",
              "引っかき傷は器物損壊と呼ばれる。ローワンは桟橋から外される。部屋は、より新しい錠で閉じられる。",
              "壊れた錠は、間違った方向を指す小さな自白のように板の上にある。",
              "パイクは壁を見ない。巡査の手を見る。夜は、その好みのまわりに組み直される。",
              "壁が持っていたものは、壊れた扉についての主張になる。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "A broken lock makes the man who broke it the subject, not the room.",
            "ja": "壊れた錠は、部屋ではなく、壊した男を主題にする。"
          }
        },
        "A21_END": {
          "text": {
            "en": [
              "21:50. Nell is on the path, waiting to be told whether she may look.",
              "Rowan will not describe the scratch to her in a doorway. She should see it, or not, on her own feet.",
              "Nell's coat is buttoned to the throat. She has come as far as the path and no farther, which is how she has survived six years of other people's doors.",
              "He tells her only that the door is open, and that he will stand outside."
            ],
            "ja": [
              "二十一時五十分。ネルが道にいて、見てよいかどうか告げられるのを待っている。",
              "ローワンは戸口で、傷の説明をしない。自分の足で見るか、見ないかだ。",
              "ネルのコートは喉まで留められている。道まで来て、それより先へは来ない。他人の扉が六年続いても、彼女がそうして残ったやり方だ。",
              "扉が開いていることと、自分が外に立つことだけを伝える。"
            ]
          },
          "end": true
        }
      }
    },
    "B18": {
      "id": "B18",
      "protagonist": "B",
      "hour": 18,
      "title": {
        "en": "Unpunched",
        "ja": "穴のない切符"
      },
      "summary": {
        "en": "A stub falls out of a donated book. Nell has to decide who is allowed to see it.",
        "ja": "寄付の本から半券が落ちる。ネルは、誰に見せるかを決めなければならない。"
      },
      "start": "B18_01",
      "nodes": {
        "B18_01": {
          "bg": "cg_stub",
          "bgm": "calm",
          "cast": [],
          "place": {
            "en": "Bell & Salt",
            "ja": "ベル＆ソルト"
          },
          "text": {
            "en": [
              "The library sends its unsold donations in a flour sack. Ivy cuts the string. Nell takes the books that will wrap fish.",
              "The night counter is already open. Two customers want rolls. The memorial has made the town hungry for small ordinary things.",
              "A tide table opens by itself. The stub slides to the counter. It stops against a heel of brown bread, as if it had chosen the least ceremonial place in the shop.",
              "[[sailing 1147]]. Eli's name is not on it. Tickets from that year did not carry names. The number is enough.",
              "The punch square is clean. Nell has seen punched tickets. They look used. This one looks as if the night never touched it.",
              "The tide table is swollen at the edges from years of damp. The stub was dry. Someone kept the paper better than the book.",
              "Nell turns the stub once. No name. No hole. The printed minute is 11:47, which is the minute the town has practiced until it sounds like weather.",
              "She serves the rolls. Her hands know the price. The rest of her is standing on a pier that is six years away.",
              "Nell knows the [[return half]] in her own drawer. She has never had the going half. Until now."
            ],
            "ja": [
              "図書館は、売れ残りの寄付本を粉袋に入れてよこす。アイビーが紐を切る。ネルは、魚を包む本を取る。",
              "夜のカウンターはもう開いている。客が二人、ロールを欲しがる。慰霊が、町を小さな普通のものへ飢えさせている。",
              "潮汐表がひとりでに開く。半券がカウンターへ滑る。黒パンの踵に当たって止まる。店でいちばん式典らしくない場所を選んだみたいに。",
              "[[sailing 1147]]。イーライの名はない。あの年の切符に名は入らなかった。番号で足りる。",
              "パンチの枠はきれいだ。ネルはパンチされた切符を見たことがある。使われた顔をしている。これは、夜に触れられなかったみたいだ。",
              "潮汐表は、何年もの湿りで端が腫れている。半券は乾いていた。誰かが本より紙をよく守った。",
              "ネルは半券を一度返す。名はない。穴もない。刷られた一分は十一時四十七分で、町が天気のように聞こえるまで練習した一分だ。",
              "ロールを出す。手は値段を知っている。ほかの彼女は、六年先の桟橋に立っている。",
              "ネルは、自分の引き出しにある[[return half]]を知っている。行きの半分は、持ったことがなかった。いままで。"
            ]
          },
          "next": "B18_02"
        },
        "B18_02": {
          "bg": "bakery",
          "cast": [
            "nell",
            "ivy"
          ],
          "text": {
            "en": [
              "Ivy sees her face and stops cutting.",
              "\"If that is what I think it is,\" Ivy says, \"it does not belong on this counter.\"",
              "The shop bell rings and no one comes in. Even the door seems to wait.",
              "Nell could hide the stub in the flour. Flour keeps secrets until someone sifts them. She does not want a secret that needs sifting.",
              "The customers are still waiting. Nell has to decide what the stub is, before the shop decides for her."
            ],
            "ja": [
              "アイビーはネルの顔を見て、切る手を止める。",
              "「それがわたしの思うものなら」とアイビーは言う。「このカウンターに置くものじゃない」",
              "店の鈴が鳴り、誰も入ってこない。扉まで待っているみたいだ。",
              "半券を粉に隠すこともできる。粉は、誰かがふるうまで秘密を守る。ふるいの要る秘密は、ほしくない。",
              "客はまだ待っている。店が先に決める前に、ネルは半券が何なのかを決めなければならない。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Tell Ivy what it is",
                "ja": "アイビーに正体を言う"
              },
              "next": "B18_03",
              "set": {
                "B18.toldIvy": true,
                "B18.keptStub": true
              }
            },
            {
              "text": {
                "en": "Say it is a bookmark",
                "ja": "栞だと言う"
              },
              "next": "B18_04",
              "set": {
                "B18.toldIvy": false,
                "B18.keptStub": true
              }
            }
          ]
        },
        "B18_03": {
          "text": {
            "en": [
              "Ivy turns the stub over with a floury finger and does not touch the printed number.",
              "\"He came in that night for two rolls. He said he would eat them on the far side.\"",
              "\"The punch should have bitten this. Ned was on the window. I remember because he overcharged a tourist and laughed.\"",
              "Ivy remembers the two rolls because Eli paid in coins and counted them twice. He was always exact with small money and careless with goodbyes.",
              "Nell thanks her. The thanks is for the rolls, and for Ned's name, and for the finger that did not smear the number.",
              "Ivy puts the stub back in Nell's hand. \"Keep it off the counter. Counters talk.\""
            ],
            "ja": [
              "アイビーは粉のついた指で半券を裏返し、印刷された番号には触れない。",
              "「あの夜、彼はロールを二つ買いに来た。向こう岸で食べると言った」",
              "「パンチは、これを噛んでいるはずだ。窓口はネッドだった。覚えている。観光客から取りすぎて、笑ったから」",
              "アイビーがロール二つを覚えているのは、イーライが硬貨で払い、二度数えたからだ。彼は小さい金にはいつも正確で、別れにはぞんざいだった。",
              "ネルは礼を言う。ロールへの礼であり、ネッドの名への礼であり、番号を汚さなかった指への礼だ。",
              "アイビーは半券をネルの手に戻す。「カウンターから離して。カウンターはしゃべる」"
            ]
          },
          "next": "B18_05"
        },
        "B18_04": {
          "text": {
            "en": [
              "Ivy looks at the stub, then at Nell, and accepts the lie the way bakers accept a late oven.",
              "\"Then keep your bookmark off the dough,\" she says.",
              "The lie sits between them like a tray that has been set down too hard.",
              "Nell wraps the next fish as if paper could cover a number. Ivy goes back to the string. Some kindnesses are only the refusal to ask again.",
              "She does not ask a second question. Nell is grateful, and does not like being grateful for a lie."
            ],
            "ja": [
              "アイビーは半券を見て、ネルを見て、パン職人が遅れた窯を受け入れるように嘘を受け入れる。",
              "「なら、その栞を生地から離しておきな」と彼女は言う。",
              "嘘は、強く置かれすぎた盆のように、二人のあいだにある。",
              "ネルは、紙が番号を覆えるみたいに次の魚を包む。アイビーは紐へ戻る。親切の中には、もう聞かないことだけの親切がある。",
              "二度目の問いはしない。ネルは感謝する。嘘のために感謝するのは、好きではない。"
            ]
          },
          "next": "B18_05"
        },
        "B18_05": {
          "bg": "window",
          "cast": [
            "nell"
          ],
          "place": {
            "en": "Ticket window",
            "ja": "切符窓口"
          },
          "text": {
            "en": [
              "The window is thirty steps from the bakery. Nell counts them without meaning to. Thirty is close enough to be seen, and far enough to turn back.",
              "Memorial cards hang in the glass. A bell, a date, a price. Ned Pike is selling them with the smile he uses for weather and for grief.",
              "The punch sits beside the cards. It is the same kind of tool as six years ago. Nell does not know if it is the same punch. She knows the hole is the point.",
              "He sees Nell and brightens, which is worse than if he had looked away.",
              "Thirty steps is also the distance between a shop that knows her and a window that knew her brother.",
              "Ned's question about a card is a kind of punch. It tries to put Eli into the memorial inventory, priced and available.",
              "\"Come to buy a card for the brother?\" he asks."
            ],
            "ja": [
              "窓口はパン屋から三十歩だ。ネルはつもりもなく数える。三十歩は、見られるには近く、引き返すには遠い。",
              "硝子に慰霊カードが掛かっている。鐘、日付、値段。ネッド・パイクは、天気にも喪にも使う笑みで売っている。",
              "カードの横にパンチがある。六年前と同じ種類の道具だ。同じパンチかどうかは分からない。分かるのは、穴が要点だということだ。",
              "ネルを見て顔を明るくする。目を逸らされるより悪い。",
              "三十歩は、彼女を知る店と、兄を知っていた窓口との距離でもある。",
              "カードについてのネッドの問いは、パンチの一種だ。イーライを慰霊の在庫に入れようとする。値段がつき、買えるものとして。",
              "「兄さんのカードを買いに来たのか」と彼は聞く。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Show him the stub",
                "ja": "半券を見せる"
              },
              "next": "B18_BE1"
            },
            {
              "text": {
                "en": "Buy nothing and leave",
                "ja": "何も買わずに離れる"
              },
              "next": "B18_06"
            }
          ]
        },
        "B18_06": {
          "bg": "bakery",
          "cast": [
            "nell"
          ],
          "sfx": "phone",
          "text": {
            "en": [
              "She walks back with the stub still unpunched. Her hand is steady. That annoys her.",
              "Ned does not call after her. A man who does not call after you has either lost interest or decided to wait.",
              "On the bakery phone, the library answers. The tide table came from a box marked WARD, held six years, released this month because the holding fee ran out.",
              "Eli returned nothing. Someone else put the book in the box. Someone else paid to make the box ordinary again.",
              "The library clerk asks if she wants the rest of the Ward box. Nell says no. A box that waited six years can wait one more night for a person who is allowed to open it.",
              "She hangs up and writes HOLDING FEE on the flour ticket, then crosses out the amount. Money is not the point. The wish to make the book ordinary is the point.",
              "Nell writes the library sentence on a flour ticket. She does not write who paid."
            ],
            "ja": [
              "半券は穴のないまま、彼女は戻る。手は震えない。それが癪だ。",
              "ネッドは呼び止めない。呼び止めない男は、興味を失ったか、待つと決めたかだ。",
              "パン屋の電話に、図書館が出る。潮汐表はウォードと書かれた箱から来た。六年預かり、保管料が尽きたので今月出された。",
              "イーライは何も返していない。本を箱に入れたのは、別の誰かだ。箱をまた普通のものにしたのも、別の誰かだ。",
              "図書館の係は、ウォードの箱の残りが要るかと聞く。ネルはいいえと言う。六年待った箱は、開ける資格のある人のために、もう一夜待てる。",
              "電話を切り、粉の伝票に保管料と書き、金額を消す。金が要点ではない。本を普通のものにしたかった意志が要点だ。",
              "ネルは図書館の文を粉の伝票に書く。誰が払ったかは書かない。"
            ]
          },
          "next": "B18_END"
        },
        "B18_BE1": {
          "bg": "window",
          "bgm": "tense",
          "cast": [
            "nell",
            "ned"
          ],
          "text": {
            "en": [
              "Ned takes the stub before she has finished holding it out. He smiles with only his mouth.",
              "\"Souvenirs,\" he says. \"People fake these.\"",
              "He puts it under the counter. The window light stays warm. The punch stays where it is.",
              "The stub disappears under the wood with a small dry sound. Nell hears the punch more loudly than the disappearance. The tool is still ready. The paper is not hers.",
              "On the walk back the thirty steps feel longer. A ticket can be taken without a struggle if the hand that takes it is already smiling.",
              "Nell leaves with an empty hand and the sudden knowledge that the night has already chosen a side."
            ],
            "ja": [
              "差し出し終わる前に、ネッドが半券を取る。口だけで笑う。",
              "「土産物だ」と彼は言う。「偽造する人がいる」",
              "カウンターの下へ入れる。窓口の灯は暖かいままだ。パンチは、そこに残る。",
              "半券は小さく乾いた音で木の下へ消える。ネルには、消える音よりパンチのほうが大きく聞こえる。道具はまだ用意ができている。紙は、もう彼女のものではない。",
              "戻る三十歩は、より長く感じる。取る手がすでに笑っていれば、切符は争わずに取られる。",
              "ネルは空手で離れ、この夜がすでに側を選んだことを知る。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "Do not hand an unpunched ticket to the man who should have punched it.",
            "ja": "穴を開けるはずだった男に、穴のない切符を渡してはいけない。"
          }
        },
        "B18_END": {
          "text": {
            "en": [
              "18:52. The pier lights come on one by one.",
              "Nell puts the stub in the same drawer as the return half. Two pieces of one crossing. Neither of them used.",
              "In the drawer the two halves do not touch. Nell leaves a finger of space between them. A crossing that never happened does not need to be forced into a pair.",
              "She shuts the drawer. The bakery bell on the door rings for a late customer. Ordinary sound. She answers it."
            ],
            "ja": [
              "十八時五十二分。桟橋の灯が一つずつ点く。",
              "ネルは半券を、帰り半分と同じ引き出しに入れる。一つの横断の、二つの欠片。どちらも使われていない。",
              "引き出しの中で、二つの半分は触れない。ネルは指一本ぶんの隙間を残す。起きなかった横断を、無理に対にする必要はない。",
              "引き出しを閉める。遅い客に、扉の鈴が鳴る。普通の音だ。彼女はそれに答える。"
            ]
          },
          "end": true
        }
      }
    },
    "B19": {
      "id": "B19",
      "protagonist": "B",
      "hour": 19,
      "title": {
        "en": "Thirty steps",
        "ja": "三十歩"
      },
      "summary": {
        "en": "Nell takes the stub as far as the pier and no farther than she can return from.",
        "ja": "ネルは半券を桟橋まで持っていく。戻れる距離より先へは行かない。"
      },
      "start": "B19_01",
      "nodes": {
        "B19_01": {
          "bg": "pier_night",
          "bgm": "night",
          "cast": [
            "nell"
          ],
          "place": {
            "en": "Working pier",
            "ja": "作業桟橋"
          },
          "text": {
            "en": [
              "The stub is in her coat. The return half is in the drawer. She does not like splitting them, and she does it anyway.",
              "A ticket in a drawer can be called private. A ticket on the pier can be taken.",
              "Memorial rope blocks the ceremonial path. The working path is still open. That is where Eli would have stood.",
              "The working path smells of tar and fish ice. Ceremony has not reached this side yet. Nell prefers it.",
              "She keeps the stub against her ribs, where a bump would tell her if it moved. Objects are more reliable than speeches.",
              "Nell walks the working path and counts nothing this time. Counting would make the pier into a shop."
            ],
            "ja": [
              "半券はコートにある。帰り半分は引き出しにある。分けるのは嫌で、それでも分ける。",
              "引き出しの切符は、私的だと言える。桟橋の切符は、取られる。",
              "慰霊の綱が式の道を塞いでいる。作業の道はまだ開いている。イーライが立ったはずの場所だ。",
              "作業の道はタールと魚の氷の匂いがする。式典はまだこちら側へ来ていない。ネルはそれを好む。",
              "半券を肋骨に当てて持つ。動けば、ぶつかった感触で分かる。物は演説より頼りになる。",
              "ネルは作業の道を歩く。今度は数えない。数えたら、桟橋が店になる。"
            ]
          },
          "next": "B19_02"
        },
        "B19_02": {
          "if": "A18.askedNell",
          "then": "B19_03",
          "else": "B19_04"
        },
        "B19_03": {
          "cast": [
            "nell",
            "rowan"
          ],
          "text": {
            "en": [
              "Rowan is on the path, writing. He sees her and does not come closer than the rope.",
              "\"You said the punch was clean,\" he says. \"If you have the ticket, I can keep it as a found object. I cannot keep it as a feeling.\"",
              "Nell keeps her hand in her pocket. \"Then find it without taking it.\"",
              "Rowan's notebook is open. He does not turn it toward her. She is grateful for a page that does not demand to be fed.",
              "If she showed the stub now, it would become his object. She is not ready for her brother to become evidence before he is allowed to remain a person.",
              "He nods. He does not reach. She respects the not-reaching more than the sentence."
            ],
            "ja": [
              "ローワンが道で書いている。彼女を見て、綱より近くへは来ない。",
              "「パンチはきれいだと言った」と彼は言う。「切符があるなら、拾得物として預かれる。気持ちとしては預かれない」",
              "ネルは手をポケットに入れたまま言う。「なら、取らずに見つけて」",
              "ローワンの手帳は開いている。彼女のほうへは向けない。食べさせろと要求しない頁に、彼女は感謝する。",
              "いま半券を見せれば、それは彼の物になる。兄が人のままでいることを許される前に、証拠になるのはまだ早い。",
              "彼は頷く。手は伸ばさない。彼女は、文より、伸ばさないことを尊重する。"
            ]
          },
          "next": "B19_05"
        },
        "B19_04": {
          "text": {
            "en": [
              "No constable stops her. The pier is full of people who came to look at a bell that is not yet hung.",
              "They talk about rope and weather. No one talks about a ticket.",
              "The new padlock has a brighter face than the hinges. Nell looks at both. New metal on old wood is a sentence even a baker can read.",
              "Someone has swept the boards in front of the store. Sweeping is what people do when they want a place to look unused.",
              "Nell walks to the cold-store door. The padlock is new. The hinges are not."
            ],
            "ja": [
              "止める巡査はいない。桟橋は、まだ掛かっていない鐘を見に来た人で埋まっている。",
              "人は綱と天気の話をする。切符の話はしない。",
              "新しい南京錠は、蝶番より顔が明るい。ネルは両方を見る。古い木の新しい金は、パン屋にも読める文だ。",
              "部屋の前の板が掃かれている。使われていないように見せたいとき、人は掃く。",
              "ネルは冷蔵室の扉まで歩く。南京錠は新しい。蝶番は、そうではない。"
            ]
          },
          "next": "B19_05"
        },
        "B19_05": {
          "if": "C18.calledNell",
          "then": "B19_06",
          "else": "B19_07"
        },
        "B19_06": {
          "text": {
            "en": [
              "Mara's warning sits in her ear. If anyone asks about the log, come to me.",
              "No one on the pier has asked. The warning still changes the way Nell looks up.",
              "Mara's voice was not warm. Warmth would have been a kind of claim. The warning was only a direction, and Nell can use a direction.",
              "Nell looks up at the dispatch window. A lamp is on."
            ],
            "ja": [
              "マラの警告が耳に残っている。帳簿のことを聞かれたら、わたしのところへ。",
              "桟橋の誰も、まだ聞いていない。それでも警告は、ネルの見上げ方を変える。",
              "マラの声は温かくなかった。温かさは、主張の一種になっただろう。警告は方向でしかなく、ネルは方向を使える。",
              "ネルは通信室の窓を見上げる。灯が点いている。"
            ]
          },
          "next": "B19_08"
        },
        "B19_07": {
          "text": {
            "en": [
              "The dispatch window is dark. Nell has no invitation and does not invent one.",
              "A dark window is not a refusal. It is only a room that has not asked her in.",
              "Nell does not invent a reason to climb the dispatch stair. A dark window is allowed to stay dark."
            ],
            "ja": [
              "通信室の窓は暗い。ネルに招きはなく、招きを作りもしない。",
              "暗い窓は拒絶ではない。まだ中へ呼んでいない部屋でしかない。",
              "ネルは通信室の階段を上る理由を作らない。暗い窓は、暗いままでいていい。"
            ]
          },
          "next": "B19_08"
        },
        "B19_08": {
          "text": {
            "en": [
              "Cass Renner is on the pier with a recorder that is not running. She lifts it in a question.",
              "The recorder's light is off. Nell checks that before she decides anything.",
              "Cass's coat is too thin for the pier wind. The recorder is the warmer object. Nell checks the dark light twice.",
              "Radio can make a brother into a segment before a sister has decided what the stub is for.",
              "Nell can speak to the radio. She can also keep the hour small."
            ],
            "ja": [
              "キャス・レナーが、回していない録音機を持って桟橋にいる。問うように、それを上げる。",
              "録音機の灯は消えている。ネルは何かを決める前に、それを確かめる。",
              "キャスのコートは桟橋の風には薄い。録音機のほうが暖かい物だ。ネルは消えた灯を二度確かめる。",
              "ラジオは、妹が半券の用途を決める前に、兄をコーナーにできる。",
              "ネルはラジオに話せる。この時間を小さく保つこともできる。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Tell Cass about the stub",
                "ja": "キャスに半券の話をする"
              },
              "next": "B19_09",
              "set": {
                "B19.metCass": true
              }
            },
            {
              "text": {
                "en": "Keep walking",
                "ja": "歩き続ける"
              },
              "next": "B19_10",
              "set": {
                "B19.metCass": false
              }
            }
          ]
        },
        "B19_09": {
          "cast": [
            "nell",
            "cass"
          ],
          "text": {
            "en": [
              "Nell does not hand the stub over. She says the number, and that it was never punched.",
              "Cass writes 1147 and underlines it. \"If this is true, the passenger list is a story.\"",
              "\"It is my brother,\" Nell says. \"Do not make him a segment yet.\"",
              "Cass repeats the number once, quietly, as if practicing not to put music under it.",
              "Nell gives her the fact and not the paper. A fact can be refused later. Paper, once handed over, starts belonging to the person who holds it.",
              "Cass lowers the recorder, which was never on. \"Then I will keep the number off the air until you say otherwise.\""
            ],
            "ja": [
              "ネルは半券を渡さない。番号と、一度もパンチされなかったことを言う。",
              "キャスは1147と書いて線を引く。「それが本当なら、乗客名簿は物語だ」",
              "「兄だ」とネルは言う。「まだコーナーにしないで」",
              "キャスは番号を一度、静かに繰り返す。その下に音楽を置かない練習をするみたいに。",
              "ネルは事実を渡し、紙は渡さない。事実はあとで拒める。紙は、渡した瞬間から、持っている人のものになり始める。",
              "キャスは、一度も入っていなかった録音機を下ろす。「なら、あなたが違うと言うまで、番号は電波に乗せない」"
            ]
          },
          "next": "B19_11"
        },
        "B19_10": {
          "text": {
            "en": [
              "Cass lets her pass. The recorder stays dark. Nell respects that more than she expected.",
              "A question that does not follow you is still a question. Nell keeps walking anyway.",
              "Behind her, Cass does not call a second time. Nell counts that as a kind of manners the station does not always have."
            ],
            "ja": [
              "キャスは通す。録音機は暗いままだ。ネルは、思ったよりそれを尊重する。",
              "追ってこない問いも、問いだ。それでもネルは歩き続ける。",
              "後ろで、キャスは二度目を呼ばない。ネルはそれを、局がいつも持っているとは限らない礼儀として数える。"
            ]
          },
          "next": "B19_11"
        },
        "B19_11": {
          "cast": [
            "nell",
            "ned"
          ],
          "text": {
            "en": [
              "Ned comes off the window steps with a ring of keys. He stops at the cold store as if checking a lock he already trusts.",
              "The keys sound ordinary. Ordinary is what a lock wants to sound like.",
              "The key ring has more keys than a memorial night should need. Nell looks at the cold-store key without knowing which one it is. Not knowing is safer than guessing.",
              "Ned's lost is a small word. It tries to make her a tourist on her own pier.",
              "\"Lost?\" he asks Nell."
            ],
            "ja": [
              "ネッドが鍵束を持って窓口の段を降りる。すでに信じている錠を確かめるように、冷蔵室で止まる。",
              "鍵の音は普通だ。錠は、普通の音をしたがる。",
              "鍵束は、慰霊の夜が必要とするより多い。ネルは、どれがそうか分からないまま冷蔵室の鍵を見る。当て推量より、分からないほうが安全だ。",
              "ネッドの迷ったかは小さな語だ。自分の桟橋で、彼女を観光客にしようとする。",
              "「迷ったか」とネルに聞く。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Follow him if he opens it",
                "ja": "開けたらついて入る"
              },
              "next": "B19_BE1"
            },
            {
              "text": {
                "en": "Go back to the bakery",
                "ja": "パン屋へ戻る"
              },
              "next": "B19_12"
            }
          ]
        },
        "B19_12": {
          "bg": "bakery",
          "cast": [
            "nell"
          ],
          "text": {
            "en": [
              "Ivy has left the oven on low. Nell stands in the heat until her hands shake for an ordinary reason.",
              "The stub is still in the coat. She checks it without taking it out.",
              "The oven heat finds the place in her coat where the stub sits. She moves a step back. Paper and ovens are a bad pair.",
              "Under the till, 1147 looks like a price. She leaves it there anyway. A price can be a reminder.",
              "She writes 1147 on a flour ticket and hides it under the till."
            ],
            "ja": [
              "アイビーは窯を弱火のままにしている。ネルは熱の中に立ち、手が普通の理由で震えるまでいる。",
              "半券はまだコートにある。出さずに、あることを確かめる。",
              "窯の熱が、コートの半券のある場所を見つける。一歩下がる。紙と窯は悪い組み合わせだ。",
              "レジの下で、1147は値段に見える。それでもそこに残す。値段は、覚え書きにもなる。",
              "粉の伝票に1147と書き、レジの下へ隠す。"
            ]
          },
          "next": "B19_END"
        },
        "B19_BE1": {
          "bg": "store_in",
          "bgm": "tense",
          "cast": [],
          "sfx": "lock",
          "text": {
            "en": [
              "Ned opens the store to show there is nothing inside. Nell steps in because nothing is what she has been told for six years.",
              "The air is cold and ordinary. The door is not ordinary once it shuts.",
              "The door shuts. The padlock is new. Her phone has no signal between cold walls.",
              "The store is ordinary only while the door is open. Nell understands that one second too late.",
              "She does not scream at once. Screaming would make the lock into a story Ned could tell first. By the time she decides, the signal is already gone.",
              "When the door opens again, it is not Ned who looks sorry. It is the night, and the night does not help."
            ],
            "ja": [
              "ネッドは、中に何もないと見せるために冷蔵室を開ける。ネルは入る。六年、何もないと言われてきたからだ。",
              "空気は冷たく、普通だ。扉は、閉まると普通ではなくなる。",
              "扉が閉まる。南京錠は新しい。冷たい壁のあいだで、電話に電波はない。",
              "部屋が普通なのは、扉が開いているあいだだけだ。ネルはそれを一秒遅れて知る。",
              "すぐには叫ばない。叫べば、錠はネッドが先に語れる話になる。決める頃には、電波はもうない。",
              "再び扉が開いたとき、申し訳なさそうなのはネッドではない。夜だ。夜は助けない。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "A locked room that has already kept one Ward is not a place to inspect alone.",
            "ja": "すでにウォードを一人留めた鍵付きの部屋を、ひとりで確かめてはいけない。"
          }
        },
        "B19_END": {
          "text": {
            "en": [
              "19:55. The library is still lit across the square.",
              "Nell decides the tide table has a history, and histories are kept on shelves.",
              "The library windows are yellow. Yellow windows look like permission. Nell knows better. A shelf keeps paper. It does not keep a night.",
              "She leaves the stub in the coat. The library can have the question. It cannot have the ticket yet."
            ],
            "ja": [
              "十九時五十五分。広場の向こうで、図書館はまだ灯っている。",
              "ネルは決める。潮汐表には来歴がある。来歴は棚に残る。",
              "図書館の窓は黄色い。黄色い窓は許可に見える。ネルはそうは思わない。棚は紙を守る。夜は守らない。",
              "半券はコートに残す。図書館には問いを渡せる。切符は、まだ渡せない。"
            ]
          },
          "end": true
        }
      }
    },
    "B20": {
      "id": "B20",
      "protagonist": "B",
      "hour": 20,
      "title": {
        "en": "The holding fee",
        "ja": "保管料"
      },
      "summary": {
        "en": "The library kept Eli's tide table until the fee ran out.",
        "ja": "図書館は、料金が切れるまでイーライの潮汐表を預かっていた。"
      },
      "start": "B20_01",
      "nodes": {
        "B20_01": {
          "bg": "library",
          "bgm": "calm",
          "cast": [
            "nell"
          ],
          "place": {
            "en": "Harbor library",
            "ja": "港の図書館"
          },
          "text": {
            "en": [
              "The clerk finds the card. TIDE TABLES, WARD. Held after the finding because no one signed for the estate box.",
              "The card is older than the memorial posters. The handwriting is a librarian's, not a family's.",
              "\"It was released this month,\" the clerk says. \"A man paid the fee in cash and asked us to donate the contents. He did not give a name.\"",
              "The library is warmer than the pier and quieter than the bakery. Nell keeps her voice at the height of a request, not a search.",
              "The clerk's card has a rubber-band stain. Six years of waiting leave marks that are not dramatic. Nell copies the card number anyway.",
              "Nell asks whether the man looked like anyone from the pier. The clerk says cash looks like cash."
            ],
            "ja": [
              "係がカードを見つける。潮汐表、ウォード。所見のあと、遺品の箱に署名する者がいなかったので預かっていた。",
              "カードは慰霊のポスターより古い。字は司書の字で、家族の字ではない。",
              "「今月、出した」と係は言う。「男が現金で料金を払い、中身を寄付してくれと言った。名は言わなかった」",
              "図書館は桟橋より暖かく、パン屋より静かだ。ネルの声は、捜索ではなく頼みの高さに留まる。",
              "係のカードに輪ゴムの染みがある。六年の待ちは、劇的でない跡を残す。それでもネルはカード番号を写す。",
              "ネルは、その男が桟橋の誰かに似ていたかと聞く。係は、現金は現金に似ていると言う。"
            ]
          },
          "next": "B20_02"
        },
        "B20_02": {
          "if": "C19.toldNellEarly",
          "then": "B20_03",
          "else": "B20_04"
        },
        "B20_03": {
          "text": {
            "en": [
              "Mara's word sits under the clerk's. Early. Nell asks whether the box listed a jacket. The clerk shakes her head.",
              "\"Only books. And a rubber band. The stub may have been inside the tide table all along.\"",
              "Early is still only a word Mara gave her. Nell does not spend it on the clerk. A word spent in the wrong room becomes gossip.",
              "If the stub lived inside the tide table, then the going half never went to the far shore either. Nell holds that possibility and does not say it aloud among the shelves.",
              "Early, and a book that waited six years. Nell holds both facts and does not yet join them."
            ],
            "ja": [
              "係の言葉の下に、マラの言葉がある。早く。ネルは、箱に上着があったかと聞く。係は首を振る。",
              "「本だけ。それと輪ゴム。半券は、ずっと潮汐表の中にあったのかもしれない」",
              "早いは、まだマラが渡した語でしかない。ネルはそれを係に使わない。間違った部屋で使われた語は噂になる。",
              "半券が潮汐表の中にいたなら、行きの半分も向こう岸へは行かなかった。ネルはその可能性を持ち、棚のあいだでは声に出さない。",
              "早い、ということと、六年待った本。ネルは両方の事実を持ち、まだ結ばない。"
            ]
          },
          "next": "B20_05"
        },
        "B20_04": {
          "text": {
            "en": [
              "Nell does not mention Mara. She asks who may see the holding record. The clerk turns the card around.",
              "The cash payment is dated November 2. Someone wanted the book moving before the memorial.",
              "November 2 is twelve days before the anniversary. Someone wanted the donation to look like ordinary library weather, not like a memorial.",
              "Nell writes the date on the back of a library slip. Dates survive better than descriptions of men who pay cash.",
              "Nell copies the date. A date is smaller than a name, and easier to keep."
            ],
            "ja": [
              "ネルはマラの名を出さない。保管の記録を誰が見られるかと聞く。係はカードを裏返す。",
              "現金の支払いは十一月二日。誰かが、慰霊の前に本を動かしたかった。",
              "十一月二日は、命日の十二日前だ。誰かが、寄付を慰霊ではなく普通の図書館の天気に見せたかった。",
              "ネルは図書館の控えの裏に日付を書く。現金を払う男の人相より、日付のほうが残る。",
              "ネルは日付を写す。日付は名より小さく、残しやすい。"
            ]
          },
          "next": "B20_05"
        },
        "B20_05": {
          "text": {
            "en": [
              "Outside, a man Nell does not know offers to buy \"any old ferry paper\" for the memorial display.",
              "He names a price that is too clean for a souvenir. He smiles like Ned. That is enough.",
              "The man names ferry paper as if paper were a category and not a brother's ticket.",
              "His coat is dry. People who have just come from the pier are not dry. Nell notices that and does not tell him.",
              "Nell keeps her hand on the coat pocket. The stub is still there."
            ],
            "ja": [
              "外で、ネルの知らない男が、慰霊の展示のために「古い連絡船の紙なら何でも」買うと言う。",
              "土産にはきれいすぎる値を言う。ネッドのような笑い方をする。それで足りる。",
              "男は、紙が分類であって兄の切符ではないかのように、連絡船の紙と言う。",
              "男のコートは乾いている。桟橋から来たばかりの人は乾いていない。ネルはそれに気づき、彼には言わない。",
              "ネルはコートのポケットに手を置く。半券はまだそこにある。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Sell him the stub",
                "ja": "半券を売る"
              },
              "next": "B20_BE1"
            },
            {
              "text": {
                "en": "Keep the stub and the return",
                "ja": "半券と帰り半分を残す"
              },
              "next": "B20_06",
              "set": {
                "B20.keptReturn": true
              }
            }
          ]
        },
        "B20_06": {
          "bg": "bakery",
          "cast": [
            "nell"
          ],
          "text": {
            "en": [
              "She puts both halves on the bakery table after closing the front blind. Going and returning. One punched by life, one never punched at all.",
              "The return half has her own handwriting on the envelope she kept it in. The stub has only the printed number.",
              "The return half is softer at the fold. Nell has opened that envelope on other November nights. The going half has never been opened by her until the book.",
              "Ivy wipes the table first. A clean table is not ceremony. It is how a bakery makes room for a fact.",
              "Ivy looks and says nothing useful, which is a kindness."
            ],
            "ja": [
              "表のブラインドを下ろしてから、両方の半分をパン屋の台に置く。行きと帰り。片方は人生に使い切られ、片方は一度もパンチされていない。",
              "帰り半分には、しまっていた封筒に彼女自身の字がある。半券には、印刷された番号だけがある。",
              "帰り半分は折り目が柔らかい。ネルは別の十一月の夜にも、その封筒を開けた。行きの半分を彼女が開けたのは、本まで一度もない。",
              "アイビーは先に台を拭く。きれいな台は式典ではない。パン屋が事実のために場所を作るやり方だ。",
              "アイビーは見て、役に立つことは言わない。それが親切だ。"
            ]
          },
          "next": "B20_END"
        },
        "B20_BE1": {
          "bg": "library",
          "bgm": "tense",
          "text": {
            "en": [
              "The money is clean. The stub leaves her hand. The man thanks her for helping the display.",
              "By morning the memorial case holds a punched ticket numbered 1147. The punch is fresh. The town will be shown a boarding that never happened.",
              "Nell still has the return half. It now contradicts a public object.",
              "The notes are new. New money on memorial week is a kind of hurry.",
              "Nell puts the money in the bakery tin and hates the sound it makes. By morning the display case will hold a punched lie, and the tin will still close.",
              "A contradiction that arrives after the display is already believed is only a private grief."
            ],
            "ja": [
              "金はきれいだ。半券は手を離れる。男は、展示を助けてくれてありがとうと言う。",
              "朝までに、慰霊のケースにはパンチ済みの1147が入る。パンチは新しい。町は、起きなかった乗船を見せられる。",
              "ネルにはまだ帰り半分がある。それは、公の物と食い違う。",
              "紙幣は新しい。慰霊の週の新しい金は、急ぎの一種だ。",
              "ネルは金をパン屋の缶に入れ、その音を憎む。朝までに展示ケースはパンチされた嘘を持ち、缶はそれでも閉まる。",
              "展示がすでに信じられたあとで届く食い違いは、私的な喪でしかない。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "A buyer who wants old ferry paper on memorial week is not collecting souvenirs.",
            "ja": "慰霊の週に古い連絡船の紙を欲しがる買い手は、土産を集めているのではない。"
          }
        },
        "B20_END": {
          "text": {
            "en": [
              "20:44. The cold store is still locked.",
              "Nell understands that a ticket can prove a boy meant to travel. It cannot prove where he stood when the boat left.",
              "She puts both halves back, separately. A ticket can say he meant to go. The locked door on the pier is still the thing that will have to say where he stood.",
              "The library card can prove the book waited. Waiting is not the same as arriving."
            ],
            "ja": [
              "二十時四十四分。冷蔵室はまだ施錠されている。",
              "ネルは分かる。切符は、少年が旅をするつもりだったことを証明できる。船が出たとき、彼がどこに立っていたかは証明できない。",
              "両方の半分を、別々に戻す。切符は、彼が行くつもりだったと言える。彼がどこに立っていたかを言わなければならないのは、まだ桟橋の鍵のかかった扉だ。",
              "図書館のカードは、本が待ったことを証明できる。待つことと、着くことは同じではない。"
            ]
          },
          "end": true
        }
      }
    },
    "B21": {
      "id": "B21",
      "protagonist": "B",
      "hour": 21,
      "title": {
        "en": "Shoulder height",
        "ja": "肩の高さ"
      },
      "summary": {
        "en": "If the store is open, Nell can see what Eli left on the wall.",
        "ja": "部屋が開いていれば、ネルはイーライが壁に残したものを見られる。"
      },
      "start": "B21_01",
      "keepOut": {
        "cond": "A21.openedStore",
        "hint": {
          "en": "The store is still locked. Rowan's hour has to open it first.",
          "ja": "部屋はまだ施錠されている。先にローワンの時間が開けなければならない。"
        }
      },
      "after": [
        "A21"
      ],
      "nodes": {
        "B21_01": {
          "bg": "store_in",
          "bgm": "sad",
          "cast": [
            "nell",
            "rowan"
          ],
          "sfx": "door",
          "place": {
            "en": "Cold store",
            "ja": "冷蔵室"
          },
          "text": {
            "en": [
              "Rowan stands outside. He does not narrate. Nell goes in because the door is open and because six years of other people's sentences have been enough.",
              "The room is colder than the pier and smaller than the story the town told. There is no rail in here.",
              "The scratch is at her shoulder. 23:41.",
              "The cold comes through the coat at once. Nell does not rub her arms. Rubbing would look like fear, and she has spent fear already, years ago, in public.",
              "Rowan stays in the doorway as promised. His lamp makes a pale square on the floor. The wall is outside that square until she steps closer.",
              "She finds the marks without being pointed to them. A sister knows the height of a brother who used to reach the top shelf and pretend it was easy.",
              "Eli's height. Eli's impatience with neat numbers."
            ],
            "ja": [
              "ローワンは外に立つ。説明はしない。ネルが入る。扉が開いているからであり、他人の言葉が六年続いたからでもある。それで足りた。",
              "部屋は桟橋より冷たく、町が語った話より小さい。ここに手すりはない。",
              "傷は彼女の肩の高さにある。二十三時四十一分。",
              "冷たさはすぐにコートを通る。ネルは腕をこすらない。こすれば恐れに見える。恐れは、何年も前に人前で使い切っている。",
              "ローワンは約束どおり戸口に残る。彼の灯が床に白い四角を作る。彼女が近づくまで、壁はその四角の外にある。",
              "指し示されずに印を見つける。妹は、上の棚に手が届いて、簡単だという顔をしていた兄の高さを知っている。",
              "イーライの背丈。きれいな数字への、イーライの苛立ち。"
            ]
          },
          "next": "B21_02"
        },
        "B21_02": {
          "bg": "cg_scratch",
          "cast": [],
          "set": {
            "B21.sawScratch": true
          },
          "text": {
            "en": [
              "She puts her fingers near the marks and does not touch them.",
              "The strokes lean the way his sevens leaned. She knows that lean from school papers she was not supposed to keep.",
              "The sevens lean. She almost smiles, and then does not. A smile in this room would be the wrong size.",
              "He wrote the true minute where a dispatcher would not look, and where a sister, years later, would. That is not comfort. It is a message that waited.",
              "Nell memorizes the spacing of the digits. Memory is hers. The wall can stay for the record.",
              "He was not on the rail. He was here, writing the true minute where a dispatcher would not look."
            ],
            "ja": [
              "指を印の近くへ寄せ、触れない。",
              "線は、彼の七の字が傾いたように傾いている。残すなと言われていた学校の紙で、その傾きを知っている。",
              "七が傾いている。危うく笑い、やめる。この部屋の笑みは、寸法が違う。",
              "彼は、通信士が見ない場所に、そして何年もあとの妹が見る場所に、本当の一分を書いた。慰めではない。待っていた伝言だ。",
              "ネルは数字の間隔を覚える。記憶は彼女のものだ。壁は記録のために残れる。",
              "彼は手すりにいなかった。ここにいて、通信士が見ない場所に、本当の一分を書いていた。"
            ]
          },
          "next": "B21_03"
        },
        "B21_03": {
          "bg": "store_in",
          "cast": [
            "nell"
          ],
          "text": {
            "en": [
              "Outside, the memorial volunteers test the bell rope. Nell has to decide whether her brother's name will be spoken with the true minute, or kept out of the public hour.",
              "The stub is still in her coat. The wall does not need the stub to be true. The town might.",
              "The test pull on the bell rope is small. The real pull will be louder. Nell listens and decides what kind of loud her brother's name is allowed to become.",
              "If she speaks, the town will hear a sister. If she does not, the town may still hear a corrected minute. Both choices keep something. Neither keeps everything."
            ],
            "ja": [
              "外で、慰霊の手伝いが鐘の綱を試す。ネルは、兄の名を本当の一分とともに言うか、公の時間から外すかを決めなければならない。",
              "半券はまだコートにある。壁が本当であるために、半券は要らない。町には、要るかもしれない。",
              "鐘の綱の試し引きは小さい。本番の引きは、より大きい。ネルは聞き、兄の名がどれほどの大きさになってよいかを決める。",
              "話せば、町は妹を聞く。話さなければ、町はそれでも訂正された一分を聞くかもしれない。どちらの選択も何かを守る。どちらも全部は守らない。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "I will speak at the bell",
                "ja": "鐘のときに話す"
              },
              "next": "B21_04",
              "set": {
                "B21.willSpeak": true
              }
            },
            {
              "text": {
                "en": "Do not put his name on the air",
                "ja": "彼の名を電波に乗せない"
              },
              "next": "B21_05",
              "set": {
                "B21.willSpeak": false
              }
            }
          ]
        },
        "B21_04": {
          "text": {
            "en": [
              "She tells Rowan she will speak. Not a speech. A correction.",
              "\"He wrote the time. I can say that much.\"",
              "She practices the two sentences under her breath. He wrote the time. He was not on the rail. Anything more would spend him.",
              "Rowan writes CONSENTED and the minute. He does not write brave. She is glad of that.",
              "Rowan writes that she consented. Consent, he says, is part of the record."
            ],
            "ja": [
              "ローワンに、話すと言う。演説ではない。訂正だ。",
              "「彼が時刻を書いた。それくらいは言える」",
              "二つの文を、息の下で練習する。彼が時刻を書いた。手すりにはいなかった。それ以上は、彼を使うことになる。",
              "ローワンは同意した、と一分を書く。勇敢とは書かない。彼女はそれに安堵する。",
              "ローワンは、彼女が同意したと書く。同意は記録の一部だ、と彼は言う。"
            ]
          },
          "next": "B21_END"
        },
        "B21_05": {
          "text": {
            "en": [
              "\"Correct the log,\" she says. \"Leave him out of the microphone. He already wrote what he could.\"",
              "Rowan nods. Consent is a fact. He records it.",
              "Keeping his name off the microphone is not the same as hiding the wall. She wants that distinction written down. Rowan writes it.",
              "Outside, the pier air feels almost warm. Almost is enough to walk.",
              "Nell steps back into the pier air. The wall stays behind her, still written."
            ],
            "ja": [
              "「帳簿を直して」と彼女は言う。「マイクから彼を外して。書けることは、もう書いた」",
              "ローワンは頷く。同意は事実だ。記録する。",
              "マイクから名を外すことと、壁を隠すことは同じではない。その区別を書いてほしい。ローワンは書く。",
              "外の桟橋の空気は、ほとんど暖かく感じる。ほとんどで、歩くには足りる。",
              "ネルは桟橋の空気へ戻る。壁は後ろに残り、書かれたまま。"
            ]
          },
          "next": "B21_END"
        },
        "B21_END": {
          "text": {
            "en": [
              "21:58. Nell walks back toward the bakery with both ticket halves in one hand.",
              "The bell is still scheduled for 11:47. The wall disagrees.",
              "The bakery will still be there. Ovens do not care which minute the town prefers. Nell walks toward that ordinary heat with both halves of a ticket that never completed a crossing.",
              "She does not look back at the store. Looking back would make the wall into a ceremony."
            ],
            "ja": [
              "二十一時五十八分。ネルは切符の両方を片手に、パン屋のほうへ戻る。",
              "鐘はまだ十一時四十七分の予定だ。壁は、それに同意しない。",
              "パン屋はまだそこにある。窯は、町がどちらの一分を好むかを気にしない。ネルは、横断を終えなかった切符の両方を持って、その普通の熱へ歩く。",
              "冷蔵室を振り返らない。振り返れば、壁が式になる。"
            ]
          },
          "end": true
        }
      }
    },
    "C18": {
      "id": "C18",
      "protagonist": "C",
      "hour": 18,
      "title": {
        "en": "The carbon",
        "ja": "カーボン"
      },
      "summary": {
        "en": "Mara is asked to read the log. The true page is still under the ink.",
        "ja": "マラは帳簿を読むよう頼まれる。本当の頁は、まだインクの下にある。"
      },
      "start": "C18_01",
      "nodes": {
        "C18_01": {
          "bg": "dispatch",
          "bgm": "sad",
          "cast": [
            "mara",
            "pike"
          ],
          "place": {
            "en": "Dispatch room",
            "ja": "通信室"
          },
          "text": {
            "en": [
              "Harlan Pike stands as if the room still belongs to the company. In a way it does. The town only borrows it for memorials.",
              "The public log is already on the shelf, open to a clean page. Someone has put a ribbon in it. Ribbons are for readings.",
              "\"You will read the [[dispatch log]],\" he says. \"The published times. People need a clean minute.\"",
              "Mara Quinn nods. Nodding is not the same as agreeing. She learned that at this desk.",
              "The ribbon is company blue. Mara notices the color and does not mention it. Colors are how a reading is dressed before anyone has heard a number.",
              "Pike's shoes leave dry prints on the old linoleum. He has not been on the wet pier. Owners often arrive already clean.",
              "Pike looks at the drawer once, then at the tide clock, as if both were furniture he still owned."
            ],
            "ja": [
              "ハーラン・パイクは、部屋がまだ会社のものだという立ち方をする。ある意味ではそうだ。町は慰霊のときだけ借りる。",
              "公表の帳簿はすでに棚にあり、きれいな頁で開いている。誰かがリボンを挟んだ。リボンは朗読のためだ。",
              "「[[dispatch log]]を読んでもらう」と彼は言う。「公表された時刻だ。人には、きれいな一分が要る」",
              "マラ・クインは頷く。頷くことと同意は同じではない。この机で、それを覚えた。",
              "リボンは会社の青だ。マラは色に気づき、口にはしない。色は、誰も数字を聞く前に朗読が着せられる服だ。",
              "パイクの靴は古いリノリウムに乾いた跡を残す。濡れた桟橋には出ていない。持ち主は、しばしばすでにきれいで着く。",
              "パイクは引き出しを一度見て、それから潮時計を見る。どちらも、まだ自分の家具であるかのように。"
            ]
          },
          "next": "C18_02"
        },
        "C18_02": {
          "text": {
            "en": [
              "When he leaves, the drawer key is where she left it, taped under the tide clock.",
              "The tape is older than the memorial rope. Mara touches it and does not peel it yet.",
              "The tape under the clock has yellowed. Mara put it there the week after the finding, when keeping the key on a ring felt like leaving a door open.",
              "Opening the drawer would not change the public book. It would only change what she is willing to know again with her hands.",
              "She can open the drawer. She can leave it shut and read what the town already believes."
            ],
            "ja": [
              "彼が去ると、引き出しの鍵は置いた場所にある。潮時計の裏に、テープで留めてある。",
              "テープは、慰霊の綱より古い。マラは触れ、まだ剥がさない。",
              "時計の裏のテープは黄ばんでいる。所見の翌週に貼った。鍵を束にしていると、扉を開けたままにしているように感じた。",
              "引き出しを開けても、公表の帳簿は変わらない。変わるのは、手がもう一度知ることを、自分が許すかどうかだけだ。",
              "引き出しを開けられる。閉じたまま、町がすでに信じていることを読むこともできる。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Open the drawer",
                "ja": "引き出しを開ける"
              },
              "next": "C18_03",
              "set": {
                "C18.openedLog": true
              }
            },
            {
              "text": {
                "en": "Leave the carbon shut",
                "ja": "カーボンを閉じたままにする"
              },
              "next": "C18_04",
              "set": {
                "C18.openedLog": false
              }
            }
          ]
        },
        "C18_03": {
          "bg": "cg_log",
          "sfx": "page",
          "cast": [],
          "text": {
            "en": [
              "The carbon is yellow. Ink on top. Pencil beneath.",
              "23:47. Then, if she tilts the page, 23:41.",
              "The pencil line is lighter. It is also earlier. A boat cannot leave twice. A book can say that it did.",
              "WARD, ELI. ABOARD. The pencil did not write that line. She did, in ink, after the call.",
              "The pencil is faint enough that a careless reader would miss it. Mara was not careless when she wrote it. She was only earlier than the call.",
              "She does not copy the pencil onto the reading card. Not yet. A private seeing is not a public reading. The distinction is thin. She keeps it anyway.",
              "When the page goes back into the drawer, the ink is on top again. Ink has been on top for six years. That is not the same as being true.",
              "Mara puts the page back. Her hands remember the night better than she wants."
            ],
            "ja": [
              "カーボンは黄色い。上がインク。下が鉛筆。",
              "二十三時四十七分。頁を傾けると、二十三時四十一分。",
              "鉛筆の行は薄い。早いのも、鉛筆だ。船は二度出られない。帳簿は、出たと言える。",
              "ウォード、イーライ。乗船。鉛筆はその行を書いていない。電話のあと、彼女がインクで書いた。",
              "鉛筆は薄く、不注意な読み手なら見逃す。書いたとき、マラは不注意ではなかった。電話より早かっただけだ。",
              "鉛筆を朗読カードには写さない。まだだ。私的に見ることは、公に読むことではない。区別は薄い。それでも守る。",
              "頁が引き出しへ戻ると、インクがまた上になる。インクは六年、上にあった。上にあることと、本当であることは同じではない。",
              "マラは頁を戻す。手は、彼女が望むよりよく、あの夜を覚えている。"
            ]
          },
          "next": "C18_05"
        },
        "C18_04": {
          "text": {
            "en": [
              "She leaves the key where it is. The log on the shelf is enough for a public reading. That is what she tells the empty room.",
              "The tide clock ticks. It is never six minutes wrong. People are.",
              "The shut drawer is a weight she knows how to carry. She has carried it through other memorials, smaller ones, when no one asked her to read.",
              "Tonight someone has asked. The weight has not changed. The hour has.",
              "Mara copies nothing yet. A shut drawer is also a decision, and decisions leave no carbon."
            ],
            "ja": [
              "鍵はそのままにする。棚の帳簿で、公の朗読には足りる。空いた部屋に、そう言う。",
              "潮時計が刻む。六分狂ったことはない。狂うのは人だ。",
              "閉じた引き出しは、持ち方を知っている重さだ。読まれなかった、より小さな慰霊も、それで越えてきた。",
              "今夜は、誰かが頼んだ。重さは変わっていない。時間が変わった。",
              "マラはまだ何も写さない。閉じた引き出しも決定だ。決定は、カーボンを残さない。"
            ]
          },
          "next": "C18_05"
        },
        "C18_05": {
          "bg": "dispatch",
          "cast": [
            "mara"
          ],
          "text": {
            "en": [
              "Nell Ward's number is still in the old call book, from the week the town stopped calling it a search.",
              "The number is in Mara's own hand. She wrote it the morning the jacket was found, and then she did not dial.",
              "The call book still has Nell's number because Mara never tore the page. Tearing would have been a decision. Not dialing was a slower one.",
              "Six years late is not an apology. Mara does not plan to offer one on the telephone.",
              "Mara can ring her. She can also decide that a sister does not need a dispatcher six years late."
            ],
            "ja": [
              "ネル・ウォードの番号は、古い通話簿に残っている。町がそれを捜索と呼ばなくなった週のものだ。",
              "番号はマラ自身の字だ。上着が見つかった朝に書き、それからかけなかった。",
              "通話簿にネルの番号が残っているのは、マラが頁を破らなかったからだ。破ることは決定だった。かけないことは、より遅い決定だった。",
              "六年遅れは謝罪ではない。マラは電話で謝罪を差し出すつもりはない。",
              "マラはかけられる。妹に、六年遅れた通信士は要らない、と決めることもできる。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Call Nell",
                "ja": "ネルに電話する"
              },
              "next": "C18_06",
              "set": {
                "C18.calledNell": true
              }
            },
            {
              "text": {
                "en": "Do not call",
                "ja": "電話しない"
              },
              "next": "C18_07",
              "set": {
                "C18.calledNell": false
              }
            }
          ]
        },
        "C18_06": {
          "sfx": "phone",
          "text": {
            "en": [
              "Nell answers on the fourth ring. Bakery noise behind her.",
              "Mara says only, \"If anyone asks you about the log, come to me before you answer.\"",
              "She does not say what the log contains. A warning is not a reading.",
              "Bakery noise makes the warning sound smaller. Mara prefers small. Small warnings can be carried without becoming a scene.",
              "When she hangs up, the dispatch room is very quiet. Quiet, after a true sentence, is not peace. It is only the next minute.",
              "Nell is silent long enough to make the warning real. Then she says, \"Who is anyone?\" Mara hangs up before she can invent a smaller truth."
            ],
            "ja": [
              "四度目の呼び鈴でネルが出る。後ろでパン屋の音がする。",
              "マラはそれだけ言う。「帳簿のことを誰かに聞かれたら、答える前にわたしのところへ来て」",
              "帳簿に何があるかは言わない。警告は、朗読ではない。",
              "パン屋の音が、警告を小さく聞かせる。マラは小さいほうを好む。小さい警告は、場面にならずに運べる。",
              "切ると、通信室はとても静かだ。本当の文のあとの静かさは、平和ではない。次の一分でしかない。",
              "ネルの沈黙が、警告を本物にする。それから言う。「誰って、誰」。マラは、もっと小さな真実を作る前に切る。"
            ]
          },
          "next": "C18_08"
        },
        "C18_07": {
          "text": {
            "en": [
              "She writes Nell's name on a scrap and does not dial. The scrap goes under the clock, next to the key.",
              "Not calling is also a kind of record.",
              "The scrap under the clock is not a record anyone else can read. Mara knows that. She writes the name anyway. Some records are only for the person who failed to act.",
              "The bakery is thirty steps from the ticket window. Mara knows the distance. She does not walk it."
            ],
            "ja": [
              "紙切れにネルの名を書き、かけない。紙切れは時計の下、鍵の隣へ行く。",
              "かけないことも、記録の一種だ。",
              "時計の下の紙切れは、他人が読める記録ではない。マラは知っている。それでも名を書く。記録の中には、動けなかった本人のためだけの記録がある。",
              "パン屋は切符窓口から三十歩だ。マラはその距離を知っている。歩かない。"
            ]
          },
          "next": "C18_08"
        },
        "C18_08": {
          "cast": [
            "mara",
            "pike"
          ],
          "text": {
            "en": [
              "Pike returns for the spare key to the memorial rope. His eyes go to the drawer, then to her face.",
              "\"The town will want you steady,\" he says. \"A reader who hesitates makes a crowd invent.\"",
              "Pike asks for the rope key as if keys were the only objects in the room. His eyes say otherwise.",
              "Mara keeps her hands on the desk. Hands that go to a drawer answer a question that has not been asked aloud.",
              "\"If you have kept any old papers,\" he says, \"tonight is a poor night to become proud of them.\""
            ],
            "ja": [
              "パイクが、慰霊の綱の予備鍵を取りに戻る。目は引き出しへ行き、それから彼女の顔へ行く。",
              "「町は、あなたに落ち着いていてほしい」と彼は言う。「ためらう読み手は、人混みに作り話をさせる」",
              "パイクは、部屋にある物が鍵だけであるかのように綱の鍵を求める。目は、そうは言っていない。",
              "マラは手を机に置く。引き出しへ行く手は、声に出されていない問いに答えてしまう。",
              "「古い紙を持っているなら」と彼は言う。「今夜は、それを誇りにするには悪い夜だ」"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Offer him the carbon",
                "ja": "カーボンを差し出す"
              },
              "next": "C18_BE1"
            },
            {
              "text": {
                "en": "Give him only the rope key",
                "ja": "綱の鍵だけ渡す"
              },
              "next": "C18_09"
            }
          ]
        },
        "C18_09": {
          "text": {
            "en": [
              "He takes the key. He thanks her as if thanks were a receipt.",
              "He does not ask again about papers. A man who does not ask again is counting on the room to stay obedient.",
              "After he goes, Mara copies the public line onto a card for the reading. 23:47. SAILED. 1147.",
              "The rope key is ordinary brass. Mara puts the public line on the card in the same hand she used six years ago. The hand has not improved. It has only become more careful about which line it copies.",
              "The card is clean. The night is not."
            ],
            "ja": [
              "彼は鍵を取る。礼を、領収のように言う。",
              "紙のことは、もう聞かない。もう聞かない男は、部屋が従順なままでいることに賭けている。",
              "彼が去ったあと、マラは朗読用のカードに公表の行を写す。二十三時四十七分。出港。1147。",
              "綱の鍵は普通の真鍮だ。マラは、六年前と同じ手で公表の行をカードに書く。手は上手くなっていない。どの行を写すかについて、より慎重になっただけだ。",
              "カードはきれいだ。夜は、そうではない。"
            ]
          },
          "next": "C18_END"
        },
        "C18_BE1": {
          "bgm": "tense",
          "text": {
            "en": [
              "She opens the drawer to prove she is not afraid. Pike does not snatch. He waits until she has put the carbon in his hand.",
              "\"Thank you,\" he says. \"I will keep this with the company papers.\"",
              "Pike's thanks is soft. Soft thanks is how a room is emptied without a raised voice.",
              "Mara looks at the empty drawer and understands that a reader without the disagreeing page can still be useful to a memorial. Usefulness is not the same as truth.",
              "The drawer is empty. The memorial still has a reader. The page that could have corrected the minute is gone."
            ],
            "ja": [
              "怖くないことを示すために、引き出しを開ける。パイクは奪わない。カーボンが自分の手に乗るまで待つ。",
              "「ありがとう」と彼は言う。「会社の書類と一緒に預かる」",
              "パイクの礼は柔らかい。柔らかい礼は、声を上げずに部屋を空にするやり方だ。",
              "マラは空の引き出しを見て、食い違う頁のない読み手も、慰霊にはまだ使えると分かる。使えることと、真実であることは同じではない。",
              "引き出しは空だ。慰霊には、まだ読み手がいる。一分を訂正できた頁は、ない。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "A carbon copy is only a witness while it stays in the room where it was written.",
            "ja": "カーボンが証人でいられるのは、書かれた部屋に残っているあいだだけだ。"
          }
        },
        "C18_END": {
          "text": {
            "en": [
              "18:58. The horn on the far point tests itself, one short note.",
              "The note is the old cough. Mara knows it without turning her head.",
              "The test horn is not the ferry. Mara knows the difference. She also knows that a town can be trained to hear any horn as the published one.",
              "Mara hears 23:41 inside the sound, whether she opened the drawer or not."
            ],
            "ja": [
              "十八時五十八分。遠い岬の汽笛が、短い一音で試し鳴きする。",
              "その音は、古い咳だ。マラは顔を向けずに、それを知る。",
              "試しの汽笛は船ではない。マラはその違いを知っている。町が、どの汽笛も公表の汽笛として聞くよう訓練されうることも、知っている。",
              "引き出しを開けたかどうかにかかわらず、マラはその音の中に二十三時四十一分を聞く。"
            ]
          },
          "sfx": "horn",
          "end": true
        }
      }
    },
    "C19": {
      "id": "C19",
      "protagonist": "C",
      "hour": 19,
      "title": {
        "en": "A line that clicks",
        "ja": "雑音の入る回線"
      },
      "summary": {
        "en": "Mara is asked to hear a horn. She decides whether Nell hears the minute first.",
        "ja": "マラは汽笛を聞くよう求められる。ネルが先にその時刻を聞くかを決める。"
      },
      "start": "C19_01",
      "nodes": {
        "C19_01": {
          "bg": "dispatch",
          "bgm": "sad",
          "cast": [
            "mara"
          ],
          "place": {
            "en": "Dispatch room",
            "ja": "通信室"
          },
          "text": {
            "en": [
              "The public log is open to the memorial page. Mara has copied the clean line twice.",
              "The first card was too neat. The second is neat enough. Neatness is what a crowd mistakes for care.",
              "The drawer stays shut unless she decides otherwise.",
              "The second card sits on the blotter. Mara reads it without moving her lips. A practiced minute can be said silently and still do harm.",
              "Below, someone laughs at a knot in the rope. Laughter on a memorial pier is not cruel. It is only early.",
              "Below the window, the pier is practicing for a bell. Mara hears rope, not the old horn."
            ],
            "ja": [
              "公表の帳簿は慰霊の頁で開いている。マラはきれいな行を二度写した。",
              "一枚目は整いすぎた。二枚目は、十分に整っている。整いは、人混みが配慮と取り違えるものだ。",
              "彼女が別の決定をしない限り、引き出しは閉じたまま。",
              "二枚目のカードが吸い取り紙の上にある。マラは唇を動かさずに読む。練習した一分は、黙って言っても害をなせる。",
              "下で、誰かが綱の結び目を笑っている。慰霊の桟橋の笑いは残酷ではない。早いだけだ。",
              "窓の下で、桟橋が鐘の練習をしている。マラが聞くのは綱で、古い汽笛ではない。"
            ]
          },
          "next": "C19_02"
        },
        "C19_02": {
          "if": "D18.calledMara",
          "then": "C19_03",
          "else": "C19_06"
        },
        "C19_03": {
          "cast": [
            "mara",
            "cass"
          ],
          "text": {
            "en": [
              "Cass comes up the stairs without a microphone. That is the first decent thing anyone from the station has done in six years.",
              "She stops at the door until Mara nods. Radio people usually enter on their own schedule.",
              "Cass's coat is beaded with pier damp. She has come from the water, not from a studio. Mara lets that count.",
              "No microphone means the visit can still be a conversation. Mara has had enough of visits that were already broadcasts.",
              "\"I will not play it on a line that clicks,\" Cass says. \"I brought the file.\""
            ],
            "ja": [
              "キャスはマイクを持たずに階段を上がる。六年、局の人間がした最初のまともなことだ。",
              "マラが頷くまで、扉で止まる。ラジオの人間はたいてい、自分の予定で入ってくる。",
              "キャスのコートに桟橋の湿りが玉になっている。スタジオからではなく、水のほうから来た。マラはそれを数に入れる。",
              "マイクがないということは、訪問はまだ会話でいられるということだ。マラは、すでに放送だった訪問を十分に受けてきた。",
              "「雑音の入る回線では流さない」とキャスは言う。「ファイルを持ってきた」"
            ]
          },
          "next": "C19_04"
        },
        "C19_04": {
          "if": "D18.keptClip",
          "then": "C19_05",
          "else": "C19_06"
        },
        "C19_05": {
          "sfx": "horn",
          "set": {
            "C19.heardClip": true
          },
          "text": {
            "en": [
              "The horn in the recording is the old point horn. Mara knows its cough.",
              "She counts the fog bell that follows on the tape. The interval is the 23:41 interval. She does not say the number aloud.",
              "The splash comes later. Mara does not name it. A name would be a finding, and she is not ready to sign another finding.",
              "The booth machine is not here. Cass has brought a small player and a respect for the clicking line. Mara listens with her eyes on the tide clock.",
              "She does not confirm the minute aloud. Confirmation would make her a witness on a recording she has not agreed to. Hearing is enough for this hour.",
              "Cass watches her face and writes HEARD IT. Nothing more."
            ],
            "ja": [
              "録音の汽笛は、古い岬の汽笛だ。マラはその咳を知っている。",
              "テープで続く霧鐘を数える。間隔は、二十三時四十一分の間隔だ。数字は声に出さない。",
              "水音はそのあと来る。マラは名を付けない。名を付ければ所見になる。彼女は、もう一つの所見に署名する用意がない。",
              "ブースの機械はここにはない。キャスは小さな再生機と、雑音の入る回線への敬意を持ってきた。マラは潮時計に目を置いたまま聞く。",
              "一分を声に出して認めはしない。認めれば、同意していない録音の証人になる。この時間は、聞くだけで足りる。",
              "キャスは彼女の顔を見て、聞いた、と書く。それ以上は書かない。"
            ]
          },
          "next": "C19_07"
        },
        "C19_06": {
          "set": {
            "C19.heardClip": false
          },
          "text": {
            "en": [
              "No one brings her a recording. The room keeps its own quiet.",
              "The stair stays empty. Mara checks it once, then stops checking. Waiting for a sound is not the same as hearing one.",
              "Memory plays the horn without a player. Mara distrusts the ease of it. Ease is how a private sound becomes a story she tells herself instead of a fact she can show.",
              "Mara can still remember the horn. Memory is not a file. She treats it carefully."
            ],
            "ja": [
              "誰も録音を持ってこない。部屋は自分の静けさを保つ。",
              "階段は空いたまま。マラは一度確かめ、それから確かめるのをやめる。音を待つことと、聞くことは同じではない。",
              "記憶は、再生機なしで汽笛を鳴らす。マラはその容易さを疑う。容易さは、私的な音を、見せられる事実ではなく、自分に語る話に変える。",
              "マラはまだ汽笛を覚えている。記憶はファイルではない。丁寧に扱う。"
            ]
          },
          "next": "C19_07"
        },
        "C19_07": {
          "cast": [
            "mara"
          ],
          "text": {
            "en": [
              "Nell may come, or she may not. The bakery is close enough that a sister can arrive without being summoned.",
              "Mara can go down to the bakery and say the boat left early.",
              "The bakery is close enough that delay is a choice, not a distance.",
              "Mara can say early without showing the pencil. Early is smaller than the page, and smaller truths can still change a sister's hour.",
              "Or she can wait until she is willing to show the pencil."
            ],
            "ja": [
              "ネルは来るかもしれないし、来ないかもしれない。パン屋は近く、妹は呼ばれなくても来られる。",
              "マラはパン屋へ降りて、船が早く出たと言える。",
              "パン屋は近く、遅れは距離ではなく選択だ。",
              "マラは鉛筆を見せずに、早いと言える。早いは頁より小さい。小さい真実も、妹の時間は変えられる。",
              "鉛筆を見せる気になるまで、待つこともできる。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Tell Nell the boat left early",
                "ja": "船が早く出たとネルに言う"
              },
              "next": "C19_08",
              "set": {
                "C19.toldNellEarly": true
              }
            },
            {
              "text": {
                "en": "Wait until the page can speak",
                "ja": "頁が話せるまで待つ"
              },
              "next": "C19_09",
              "set": {
                "C19.toldNellEarly": false
              }
            }
          ]
        },
        "C19_08": {
          "bg": "bakery",
          "cast": [
            "mara",
            "nell"
          ],
          "text": {
            "en": [
              "Nell listens with flour on her wrist.",
              "The shop is between customers. Ivy stays at the oven and pretends not to hear, which is a kind of door.",
              "\"Early,\" she repeats. \"Then he was not late for a boat that had gone.\"",
              "Nell repeats early as if testing whether the word can stand on a bakery floor.",
              "Mara leaves before the next customer. A dispatcher who stays too long becomes part of the shop's gossip, and gossip is a kind of ink.",
              "Mara does not say where he was. Not yet. She says, \"Come back when I can show you a page.\""
            ],
            "ja": [
              "ネルは手首に粉をつけたまま聞く。",
              "店は客の合間だ。アイビーは窯の前に残り、聞こえないふりをする。それも扉の一種だ。",
              "「早く」と繰り返す。「なら、彼は出た船に遅れたんじゃない」",
              "ネルは、早い、を繰り返す。その語がパン屋の床に立てるかを試すみたいに。",
              "マラは次の客の前に出る。長く残る通信士は、店の噂の一部になる。噂はインクの一種だ。",
              "マラは彼がどこにいたかを言わない。まだだ。「頁を見せられるようになったら、また来て」と言う。"
            ]
          },
          "next": "C19_10"
        },
        "C19_09": {
          "text": {
            "en": [
              "Mara stays at the desk. Waiting is a discipline. It is also how six years happened.",
              "She writes the public line a third time. The third card is not better. It is only later.",
              "The third card is identical to the second. Mara stacks them. A stack of identical clean minutes is still one minute."
            ],
            "ja": [
              "マラは机に残る。待つことは規律だ。六年が起きたやり方でもある。",
              "公表の行を三度目に書く。三枚目は、より良くはない。ただ、より遅い。",
              "三枚目のカードは二枚目と同じだ。マラは重ねる。同じきれいな一分の束も、一分でしかない。"
            ]
          },
          "next": "C19_10"
        },
        "C19_10": {
          "bg": "dispatch",
          "cast": [
            "mara"
          ],
          "text": {
            "en": [
              "The carbon is still in the drawer, unless the night has already gone wrong. Mara checks the tape on the key.",
              "The tape holds. She does not open the drawer to prove it.",
              "The match is wooden and ordinary. Ordinary things are how fires start in rooms that have kept paper too long.",
              "Mara bins it and washes her hands, though she has not struck anything. Habit is not innocence. It is only habit.",
              "A match sits beside the tide clock. She does not remember putting it there. She puts it in the bin."
            ],
            "ja": [
              "夜がすでに狂っていない限り、カーボンはまだ引き出しにある。マラは鍵のテープを確かめる。",
              "テープは持っている。証明のために引き出しは開けない。",
              "マッチは木で、普通だ。紙を長く持った部屋で火が始まるのは、普通の物からだ。",
              "マラはそれを捨て、手を洗う。何も擦っていないのに。習慣は潔白ではない。習慣でしかない。",
              "潮時計の横にマッチがある。置いた覚えはない。ごみ箱へ入れる。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Burn the carbon and be done",
                "ja": "カーボンを燃やして終わらせる"
              },
              "next": "C19_BE1"
            },
            {
              "text": {
                "en": "Leave the page where it is",
                "ja": "頁をそのままにする"
              },
              "next": "C19_11"
            }
          ]
        },
        "C19_11": {
          "text": {
            "en": [
              "The page remains. Mara writes the public reading card again, as if neatness could delay a decision.",
              "The card says 23:47. The drawer says nothing, because drawers do not speak. People do.",
              "She leaves the drawer shut. The page inside does not need her to look at it every hour. It needs her not to destroy it."
            ],
            "ja": [
              "頁は残る。マラは公表用の朗読カードをもう一度書く。丁寧さが決定を遅らせられるみたいに。",
              "カードは二十三時四十七分と言う。引き出しは何も言わない。引き出しは話さない。話すのは人だ。",
              "引き出しは閉じたままにする。中の頁は、毎時間見られる必要はない。壊されない必要がある。"
            ]
          },
          "next": "C19_END"
        },
        "C19_BE1": {
          "bgm": "tense",
          "text": {
            "en": [
              "The carbon takes the flame quickly. Pencil goes first, then ink, then the name.",
              "Mara opens the window. The ash goes out over the pier.",
              "The public book remains. It is enough for a reading. It is not enough for a correction.",
              "The ash is lighter than the paper was. Mara watches it go and feels, for a moment, the false ease of a finished task.",
              "Then the tide clock ticks. The minute remains. Only the proof has left.",
              "She can still read 23:47 at the memorial. There is nothing left that can make her honest in public."
            ],
            "ja": [
              "カーボンはすぐに火を取る。先に鉛筆、それからインク、それから名。",
              "マラは窓を開ける。灰は桟橋の上へ出る。",
              "公表の帳簿は残る。朗読には足りる。訂正には足りない。",
              "灰は、紙だったときより軽い。マラはそれが行くのを見て、一瞬、終わった仕事の偽の楽さを感じる。",
              "それから潮時計が刻む。一分は残る。去ったのは証明だけだ。",
              "慰霊では、まだ二十三時四十七分を読める。人前で彼女を正直にするものは、もう残っていない。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "If the only disagreeing page burns, the published minute becomes the only minute.",
            "ja": "食い違う唯一の頁が燃えれば、公表の一分が唯一の一分になる。"
          }
        },
        "C19_END": {
          "text": {
            "en": [
              "19:59. Tom Rusk's cabin light comes on aboard the Star.",
              "Mara thinks of the captain who left when he was told, and of the dispatcher who wrote what she was told.",
              "Two people who kept the published minute can still be asked what they kept underneath it. Mara writes neither name. She only looks at the cabin light until it steadies.",
              "Both of them can still be asked. Asking is not the same as being answered."
            ],
            "ja": [
              "十九時五十九分。スターでトム・ラスクの船室の灯が点く。",
              "マラは、言われたときに出た船長と、言われたことを書いた通信士を思う。",
              "公表の一分を守った二人には、その下に何を守ったかを、まだ聞ける。マラはどちらの名も書かない。船室の灯が落ち着くのを見るだけだ。",
              "二人とも、まだ聞ける。聞くことと、答えられることは同じではない。"
            ]
          },
          "end": true
        }
      }
    },
    "C20": {
      "id": "C20",
      "protagonist": "C",
      "hour": 20,
      "title": {
        "en": "Pencil under ink",
        "ja": "インクの下の鉛筆"
      },
      "summary": {
        "en": "Mara decides whether the true minute will be shown before the reading.",
        "ja": "マラは、朗読の前に本当の一分を見せるかを決める。"
      },
      "start": "C20_01",
      "nodes": {
        "C20_01": {
          "bg": "dispatch",
          "bgm": "sad",
          "cast": [
            "mara"
          ],
          "place": {
            "en": "Dispatch room",
            "ja": "通信室"
          },
          "text": {
            "en": [
              "Rehearsal is at 20:30. Pike wants to hear the public line in Mara's voice before the crowd arrives.",
              "The reading card is already written. 23:47. Mara has said those numbers so often they no longer sound like a night.",
              "Rehearsal is a kindness with teeth. If Mara stumbles now, Pike can replace her with a smoother reader before the town arrives.",
              "She sets the card where the lamp will help a voice. Help is not the same as truth. She knows which one the rehearsal is for.",
              "She can read 23:47 and keep her pension of silence. She can tilt the carbon and show the pencil."
            ],
            "ja": [
              "リハーサルは二十時三十分。パイクは、人が来る前に、マラの声で公表の行を聞きたい。",
              "朗読のカードはもう書いてある。二十三時四十七分。マラはその数字を何度も言ったので、もう夜のようには聞こえない。",
              "リハーサルは、歯のある親切だ。いま噛めば、町が来る前に、パイクはより滑らかな読み手に替えられる。",
              "灯が声を助ける場所にカードを置く。助けることと真実は同じではない。リハーサルがどちらのためかは、知っている。",
              "二十三時四十七分を読み、沈黙という年金を守ることもできる。カーボンを傾け、鉛筆を見せることもできる。"
            ]
          },
          "next": "C20_02"
        },
        "C20_02": {
          "if": "C18.openedLog",
          "then": "C20_02A",
          "else": "C20_02B"
        },
        "C20_02A": {
          "text": {
            "en": [
              "She already knows the tilt. At eighteen hundred the pencil came up under the ink, and she put it back.",
              "Knowing is not the same as showing. Rowan Hale is on the stair. He does not enter until she says he may.",
              "The tilt is a small motion. Small motions are how a six-year silence begins to end, if she lets them.",
              "Rowan waits on the stair without calling up. Mara notes the waiting. A constable who can wait can be shown a page."
            ],
            "ja": [
              "傾け方は、もう知っている。十八時に、鉛筆はインクの下から上がり、彼女は戻した。",
              "知っていることと、見せることは同じではない。ローワン・ヘイルが階段にいる。入ってよいと言われるまで、入らない。",
              "傾けることは小さな動きだ。許せば、六年の沈黙が終わり始めるのは、小さな動きからだ。",
              "ローワンは呼び上げずに階段で待つ。マラはその待ちを記す。待てる巡査には、頁を見せられる。"
            ]
          },
          "next": "C20_03"
        },
        "C20_02B": {
          "text": {
            "en": [
              "She left the drawer shut at eighteen hundred. The carbon has waited anyway. Waiting does not improve a page.",
              "Rowan Hale is on the stair. He does not enter until she says he may. The drawer is still a decision, even unopened.",
              "Not opening the drawer at eighteen hundred did not make the carbon younger. It only postponed the moment when her hands would have to choose.",
              "Rowan waits. The drawer waits. Mara dislikes being the last of the three to move."
            ],
            "ja": [
              "十八時、引き出しは閉じたままにした。それでもカーボンは待っていた。待つことは、頁を良くしない。",
              "ローワン・ヘイルが階段にいる。入ってよいと言われるまで、入らない。開けていなくても、引き出しはまだ決定だ。",
              "十八時に引き出しを開けなかったことは、カーボンを若くしない。手が選ばなければならない瞬間を、延ばしただけだ。",
              "ローワンが待つ。引き出しが待つ。マラは、三人のうち最後に動くのが自分であることが嫌だ。"
            ]
          },
          "next": "C20_03"
        },
        "C20_03": {
          "text": {
            "en": [
              "The drawer opens. The carbon is still there. Six years have not improved the handwriting.",
              "Mara lays the page where the lamp can reach it. She does not yet tilt it.",
              "The lamp makes the ink look newer than it is. Pencil, if she tilts, will look older and more honest.",
              "She can still choose the ink. Choosing the ink would keep the rehearsal easy and the night expensive later."
            ],
            "ja": [
              "引き出しが開く。カーボンはまだある。六年経っても、字は上手くなっていない。",
              "マラは、灯が届く場所に頁を置く。まだ傾けない。",
              "灯は、インクを実際より新しく見せる。傾ければ、鉛筆はより古く、より正直に見える。",
              "まだインクを選べる。インクを選べば、リハーサルは楽になり、夜はあとで高くつく。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Show the pencil line",
                "ja": "鉛筆の行を見せる"
              },
              "next": "C20_04",
              "set": {
                "C20.showedPencil": true
              }
            },
            {
              "text": {
                "en": "Read only the ink",
                "ja": "インクだけを読む"
              },
              "next": "C20_06",
              "set": {
                "C20.showedPencil": false
              }
            }
          ]
        },
        "C20_04": {
          "bg": "cg_log",
          "cast": [
            "mara",
            "rowan"
          ],
          "sfx": "page",
          "text": {
            "en": [
              "She tilts the page to the lamp. 23:41 appears under 23:47 like a second thought that was the first truth.",
              "Rowan does not touch the paper. \"Who told you to write the later time?\"",
              "\"Harlan,\" Mara says. \"And I wrote it. Both of those sentences are required.\"",
              "Rowan reads both times without asking her to apologize for either. Mara finds that more difficult than blame. Blame can be refused. A plain question has to be answered.",
              "She answers with the two sentences she has owed the page for six years. Then she stops. Stopping is part of not making the constable into the reader.",
              "Rowan writes both sentences. He does not ask her to read them to the town. That is still her hour."
            ],
            "ja": [
              "頁を灯に傾ける。二十三時四十七分の下に二十三時四十一分が現れる。あとからの考えに見えて、最初の真実だったものだ。",
              "ローワンは紙に触れない。「遅い時刻を書けと言ったのは誰だ」",
              "「ハーラン」とマラは言う。「そして、わたしが書いた。その二つの文が、両方要る」",
              "ローワンは二つの時刻を読み、どちらについても謝れとは言わない。マラには、それが責めより難しい。責めは拒める。平たい問いには答えなければならない。",
              "六年、頁に借りていた二つの文で答える。それから止まる。止まることは、巡査を読み手にしないことの一部だ。",
              "ローワンは二つの文を書く。町に読めとは言わない。それはまだ、彼女の時間だ。"
            ]
          },
          "next": "C20_05"
        },
        "C20_05": {
          "bg": "dispatch",
          "text": {
            "en": [
              "She puts the carbon back. Showing is not the same as reading it to the town. That choice is still ahead, and she keeps it.",
              "Rowan leaves the stair without the page. A constable who takes the carbon takes the only witness out of the room.",
              "The carbon returns to the drawer. Showing a constable is not the same as reading a town. Mara repeats that to herself until it is a rule and not a comfort."
            ],
            "ja": [
              "カーボンを戻す。見せることと、町に読むことは同じではない。その選択はまだ先にあり、彼女が持っている。",
              "ローワンは頁を持たずに階段を降りる。カーボンを持っていく巡査は、唯一の証人を部屋から出す。",
              "カーボンは引き出しへ戻る。巡査に見せることと、町に読むことは同じではない。マラは、それが慰めではなく規則になるまで、自分に繰り返す。"
            ]
          },
          "next": "C20_07"
        },
        "C20_06": {
          "cast": [
            "mara",
            "pike"
          ],
          "text": {
            "en": [
              "At rehearsal she reads 23:47. Pike nods. The volunteers nod. The minute stays clean.",
              "Mara's voice does not shake. That is the problem.",
              "The volunteers applaud softly after the rehearsal, as if a clean reading were a hymn. Mara does not bow.",
              "Pike's comfort is a word that wants her to stop. She thanks him because thanks ends conversations. Ending is not agreement.",
              "Afterward Pike says the reading will comfort the town. Mara thanks him for the word comfort and does not use it."
            ],
            "ja": [
              "リハーサルで、彼女は二十三時四十七分を読む。パイクが頷く。手伝いが頷く。一分はきれいなまま。",
              "マラの声は震えない。それが問題だ。",
              "リハーサルのあと、手伝いは小さく拍手する。きれいな朗読が賛美歌であるかのように。マラは会釈しない。",
              "パイクの慰める、は、彼女を止めたい語だ。礼を言う。礼は会話を終える。終えることは同意ではない。",
              "あとでパイクは、朗読が町を慰めると言う。マラは慰めるという言葉に礼を言い、自分では使わない。"
            ]
          },
          "next": "C20_07"
        },
        "C20_07": {
          "bg": "memorial",
          "cast": [
            "mara"
          ],
          "text": {
            "en": [
              "The bell rope is new. Mara stands where she will stand tonight and hears the pier.",
              "The cold store is a darker square beyond the rope. She does not walk to it.",
              "From the rope she can see the dispatch window. The room looks smaller from the pier. Small rooms have held large minutes before.",
              "Pike's dignified is a coat he wants the reading to wear. Mara has worn company coats. She knows they button from the outside.",
              "Pike asks if she is ready to give the town a dignified reading."
            ],
            "ja": [
              "鐘の綱は新しい。マラは今夜立つ場所に立ち、桟橋を聞く。",
              "綱の向こうで、冷蔵室はより暗い四角だ。そこへは歩かない。",
              "綱から通信室の窓が見える。桟橋から、部屋は小さく見える。小さい部屋が大きな一分を持ったことは、前にもある。",
              "パイクの品位ある、は、朗読に着せたい上着だ。マラは会社の上着を着たことがある。外からボタンを留めることを知っている。",
              "パイクは、町に品位ある朗読をする用意があるかと聞く。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Promise the dignified reading",
                "ja": "品位ある朗読を約束する"
              },
              "next": "C20_BE1"
            },
            {
              "text": {
                "en": "Say she will read the book",
                "ja": "帳簿を読むと言う"
              },
              "next": "C20_08"
            }
          ]
        },
        "C20_08": {
          "text": {
            "en": [
              "Pike hears a smaller promise than he wanted. He accepts it for now.",
              "\"The book,\" he says, as if the word could be kept in one meaning.",
              "The book can mean the public log or the carbon. Mara leaves the word unnarrowed. Pike hears what he prefers. Preference is not a signature.",
              "Mara returns to the dispatch room and leaves the lamp on."
            ],
            "ja": [
              "パイクは、望んだより小さい約束を聞く。いまは受け入れる。",
              "「帳簿を」と彼は言う。その語を、一つの意味に留めておけるかのように。",
              "帳簿は、公表の記録にもカーボンにもなりうる。マラはその語を狭めない。パイクは好むほうを聞く。好みは署名ではない。",
              "マラは通信室へ戻り、灯をつけたままにする。"
            ]
          },
          "next": "C20_END"
        },
        "C20_BE1": {
          "bgm": "tense",
          "text": {
            "en": [
              "She promises the dignified reading in front of the volunteers. The promise is witnessed.",
              "Pike repeats it back to her, kindly, so the witnesses can hear the kindness.",
              "If she later tries to tilt the page, Pike will call it a betrayal of a public undertaking, and the town will hear that word first.",
              "The volunteers hear dignified and nod. A witnessed promise is a second ink, laid over whatever she might later tilt.",
              "Mara understands, as she walks back, that she has rehearsed not only a minute but a cage.",
              "A rehearsed lie is harder to leave than a private one."
            ],
            "ja": [
              "手伝いの前で、品位ある朗読を約束する。約束には証人がいる。",
              "パイクは優しく繰り返す。証人が、その優しさを聞けるように。",
              "あとで頁を傾けようとすれば、パイクは公の約束への裏切りと呼び、町はその言葉を先に聞く。",
              "手伝いは品位あるを聞いて頷く。証された約束は、あとで傾けるかもしれないものの上に重ねた、二度目のインクだ。",
              "戻りながら、マラは分かる。リハーサルしたのは一分だけではなく、檻でもある。",
              "リハーサルした嘘は、私的な嘘より離れにくい。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "Do not promise a clean minute in a room that can quote you.",
            "ja": "引用できる部屋で、きれいな一分を約束してはいけない。"
          }
        },
        "C20_END": {
          "text": {
            "en": [
              "20:58. The cold store is a darker square on the pier.",
              "Mara knows what dawn found there. She has not said it. The hour for saying is close.",
              "She knows the dawn finding and has not said it. Saying it before the bell would spend a sister's hour. Mara keeps the sentence and lets the lamp stay on.",
              "The lamp stays on. A lit room is not a confession. It is only a room that can still be entered."
            ],
            "ja": [
              "二十時五十八分。冷蔵室は、桟橋のより暗い四角だ。",
              "マラは、夜明けがそこで見つけたものを知っている。言っていない。言う時間が近い。",
              "夜明けの所見を知っていて、言っていない。鐘の前に言えば、妹の時間を使う。マラは文を保ち、灯をつけたままにする。",
              "灯はついたまま。明るい部屋は自白ではない。まだ入れる部屋でしかない。"
            ]
          },
          "end": true
        }
      }
    },
    "C21": {
      "id": "C21",
      "protagonist": "C",
      "hour": 21,
      "title": {
        "en": "What she signed",
        "ja": "署名したもの"
      },
      "summary": {
        "en": "Mara decides whether she will read the correction herself.",
        "ja": "マラは、訂正を自分で読むかを決める。"
      },
      "start": "C21_01",
      "nodes": {
        "C21_01": {
          "bg": "dispatch",
          "bgm": "sad",
          "cast": [
            "mara"
          ],
          "place": {
            "en": "Dispatch room",
            "ja": "通信室"
          },
          "text": {
            "en": [
              "The reading card is on the desk. 23:47. Mara has copied it so often the numbers look like furniture.",
              "The far-shore boat is listed on the old board by the stair. 21:30. A person can still leave.",
              "The 21:30 boat is a real departure. Mara can hear its earlier horn from the stair if the wind is right. Leaving would be easy to describe afterward as fatigue.",
              "The reading card waits. A card can be read by someone who did not write the minute. That is why leaving is tempting, and why it fails.",
              "She can leave town on the 21:30 boat to the far shore and let someone else read. The Star is not the only hull in the bay."
            ],
            "ja": [
              "朗読のカードが机にある。二十三時四十七分。何度も写したので、数字は家具のように見える。",
              "階段脇の古い掲示に、向こう岸の船がある。二十一時三十分。人はまだ出られる。",
              "二十一時三十分の船は、本当の出港だ。風がよければ、階段からその前の汽笛が聞こえる。去ることは、あとから疲れとして説明しやすい。",
              "朗読のカードが待つ。カードは、その一分を書かなかった人にも読める。だから去ることは誘惑で、だから失敗する。",
              "二十一時三十分の向こう岸行きに乗って町を出、誰かに読ませることもできる。湾にある船体は、スターだけではない。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Take the 21:30 boat",
                "ja": "二十一時三十分の船に乗る"
              },
              "next": "C21_BE1"
            },
            {
              "text": {
                "en": "Stay for the reading",
                "ja": "朗読のために残る"
              },
              "next": "C21_02"
            }
          ]
        },
        "C21_02": {
          "if": "C20.showedPencil",
          "then": "C21_03",
          "else": "C21_05"
        },
        "C21_03": {
          "text": {
            "en": [
              "Rowan has seen the pencil. The choice is no longer whether the truth exists. It is whether Mara will be the one to say it.",
              "A constable can carry a page. A dispatcher who wrote the page is the person the town will hear as the writer.",
              "Rowan has the pencil in his notebook now, as a copy. A copy is not the carbon. The town will still want the person who wrote the first line.",
              "Mara can hide behind a constable's mouth. Hiding would keep her pension of silence one more night. One more night is how six years were made."
            ],
            "ja": [
              "ローワンは鉛筆を見た。選択は、真実があるかどうかではない。それを言うのがマラかどうかだ。",
              "巡査は頁を運べる。頁を書いた通信士は、町が書き手として聞く人だ。",
              "ローワンの手帳には、いま鉛筆が写しとしてある。写しはカーボンではない。町はそれでも、最初の行を書いた人を欲しがる。",
              "マラは巡査の口の後ろに隠れられる。隠れれば、沈黙という年金をもう一夜守れる。もう一夜、が六年を作った。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "I will read the correction",
                "ja": "訂正を読む"
              },
              "next": "C21_04",
              "set": {
                "C21.willRead": true
              }
            },
            {
              "text": {
                "en": "Let the constable read it",
                "ja": "巡査に読ませる"
              },
              "next": "C21_06",
              "set": {
                "C21.willRead": false
              }
            }
          ]
        },
        "C21_04": {
          "text": {
            "en": [
              "She writes a second card. 23:41. Then the ink line, crossed once.",
              "Her hand is steady. She dislikes that less than she did at eighteen hundred.",
              "The second card is not neat. Neatness belonged to the public minute. The correction is allowed to look like a hand that finally stopped copying.",
              "She puts both cards where a crowd can see her choose, even if they cannot read the numbers yet.",
              "She puts both cards in her coat. The public book stays on the shelf until she decides which card the crowd will hear first."
            ],
            "ja": [
              "二枚目のカードを書く。二十三時四十一分。それからインクの行に、一度線を引く。",
              "手は安定している。十八時のときほど、それを嫌ってはいない。",
              "二枚目のカードは整っていない。整いは公表の一分のものだった。訂正は、ようやく写すのをやめた手に見えてよい。",
              "両方のカードを、人混みがまだ数字を読めなくても、選ぶところは見える場所に入れる。",
              "両方のカードをコートに入れる。人混みが先に聞くカードを決めるまで、公表の帳簿は棚に残る。"
            ]
          },
          "next": "C21_END"
        },
        "C21_05": {
          "set": {
            "C21.willRead": false
          },
          "text": {
            "en": [
              "She never showed the pencil. There is no correction she is willing to invent from memory alone.",
              "Memory can keep a horn. A memorial needs a page.",
              "Memory of a horn is not a page. Mara will not invent a correction from sound alone. If the pencil was never shown, the public book remains the only book she can hold up.",
              "She still intends to stand at the rope. Absence would be another kind of false minute.",
              "She will read the book as it stands, or she will read nothing. Tonight she still intends to stand there."
            ],
            "ja": [
              "鉛筆は見せなかった。記憶だけで作る訂正は、したくない。",
              "記憶は汽笛を保てる。慰霊には頁が要る。",
              "汽笛の記憶は頁ではない。マラは音だけで訂正を作らない。鉛筆を一度も見せていないなら、掲げられる帳簿は公表の帳簿だけだ。",
              "それでも綱のところに立つつもりでいる。不在は、偽の一分の別の形になる。",
              "帳簿をそのまま読むか、何も読まないかだ。今夜は、まだそこに立つつもりでいる。"
            ]
          },
          "next": "C21_END"
        },
        "C21_06": {
          "text": {
            "en": [
              "\"I signed it,\" Mara says. \"That does not make me the only mouth.\"",
              "Rowan can carry the page. She will stand beside him or she will not. She has not decided that smaller thing.",
              "Letting Rowan read does not unwrite her signature. It only changes who the crowd hears first.",
              "Mara has not decided whether she will stand beside him. Standing is a sentence. She wants one more hour before she signs it with her body.",
              "The smaller thing still matters. A town watches who stands where."
            ],
            "ja": [
              "「署名したのはわたし」とマラは言う。「だからといって、口がわたしだけになるわけではない」",
              "ローワンが頁を運べる。彼女は隣に立つか、立たないかだ。その小さいことは、まだ決めていない。",
              "ローワンに読ませても、署名は消えない。人混みが先に聞く人が変わるだけだ。",
              "隣に立つかは、まだ決めていない。立つことは一文だ。体で署名する前に、もう一時間が欲しい。",
              "小さいことも、まだ大事だ。町は、誰がどこに立つかを見る。"
            ]
          },
          "next": "C21_END"
        },
        "C21_BE1": {
          "bg": "ferry",
          "bgm": "tense",
          "text": {
            "en": [
              "The 21:30 boat leaves on time. Mara watches Marrow Bay become lights.",
              "She has the coat, the quiet, and no card that the town can hear.",
              "At 23:47 someone else will read her old line. The carbon, if it still exists, will have no reader who wrote it.",
              "The far shore is only lights and then a street. Mara has the quiet she thought she wanted. Quiet, without the card, is only absence.",
              "At the memorial minute someone else will use her old voice's numbers. The numbers will sound finished. She will not be there to make them unfinished.",
              "Leaving is a kind of signature."
            ],
            "ja": [
              "二十一時三十分の船は定刻に出る。マラは、マロウ湾が灯になるのを見る。",
              "手元にあるのはコートと静けさで、町が聞けるカードはない。",
              "二十三時四十七分に、誰かが彼女の古い行を読む。カーボンがまだあるとしても、それを書いた読み手はいない。",
              "向こう岸は灯になり、それから通りになる。マラは、欲しいと思っていた静けさを持つ。カードのない静けさは、不在でしかない。",
              "慰霊の一分に、誰かが彼女の古い声の数字を使う。数字は終わったように聞こえる。終わっていないものにする彼女は、そこにいない。",
              "去ることは、署名の一種だ。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "The person who wrote the minute has to be on the pier when the minute is read.",
            "ja": "その一分を書いた人は、一分が読まれるとき、桟橋にいなければならない。"
          }
        },
        "C21_END": {
          "text": {
            "en": [
              "21:56. The memorial path fills.",
              "Mara puts the carbon in her coat, or leaves the public book under her arm, according to what she has already chosen.",
              "The path fills with coats and memorial cards. Mara walks into that ordinary crowd carrying either a carbon or a public book. The tide clock does not care which. The night will.",
              "The tide clock keeps its minute. People will have to keep theirs."
            ],
            "ja": [
              "二十一時五十六分。慰霊の道が埋まる。",
              "マラは、すでに選んだことに従って、カーボンをコートに入れるか、公表の帳簿を脇に抱える。",
              "道がコートと慰霊カードで埋まる。マラは、カーボンか公表の帳簿かを持って、その普通の人混みへ入る。潮時計はどちらでも気にしない。夜は気にする。",
              "潮時計は自分の分を守る。人は、自分の分を守らなければならない。"
            ]
          },
          "end": true
        }
      }
    },
    "D18": {
      "id": "D18",
      "protagonist": "D",
      "hour": 18,
      "title": {
        "en": "A file with no name",
        "ja": "名のないファイル"
      },
      "summary": {
        "en": "Cass receives harbor sound that does not match the published minute.",
        "ja": "キャスは、公表の時刻と合わない港の音を受け取る。"
      },
      "start": "D18_01",
      "nodes": {
        "D18_01": {
          "bg": "booth",
          "bgm": "radio",
          "cast": [
            "cass"
          ],
          "sfx": "static",
          "place": {
            "en": "Marrow FM",
            "ja": "マロウFM"
          },
          "text": {
            "en": [
              "The drive has no label. June left a note: FOUND IN BOX. DO NOT AIR.",
              "The station mailbox usually holds bills and a church bulletin. Tonight it holds a night that someone recorded and did not sign.",
              "Cass airs nothing yet. She puts on headphones and lets the pier come into the booth.",
              "Water. A gull. A horn at a time the board would not have allowed. Then, later, a splash that is heavy for a body and wrong for a wave.",
              "She counts the gap. Six minutes, if the fog bell on the tape is the same bell the harbor still uses. She does not write a name for the splash.",
              "The booth clock is a minute fast. Cass leaves it that way. A fast clock keeps a host from starting late. It does not help her place a horn.",
              "She writes WATER, HORN, GAP, SPLASH on the pad. The splash stays unnamed. Naming would be a finding, and she does not sign findings on first listen.",
              "June's DO NOT AIR is still taped to the drive. Cass leaves the tape on. Instructions that arrive with a sound should stay visible until the sound is understood.",
              "She writes the order of the sounds before she writes any meaning. Meaning can wait. Order cannot."
            ],
            "ja": [
              "ドライブにラベルはない。ジューンのメモがある。箱で発見。流すな。",
              "局の郵便受けには、たいてい請求書と教会の週報が入る。今夜は、誰かが録って署名しなかった夜が入っている。",
              "キャスはまだ何も流さない。ヘッドホンを着け、桟橋をブースへ入れる。",
              "水。鴎。掲示が許さない時刻の汽笛。そのあと、体にしては重く、波にしては違う水音。",
              "間隔を数える。テープの霧鐘が、港がまだ使っている鐘と同じなら、六分。水音に名は書かない。",
              "ブースの時計は一分進んでいる。キャスはそのままにする。進んだ時計は、進行役を遅れさせない。汽笛の位置を決める助けにはならない。",
              "控えに、水、汽笛、間隔、水音、と書く。水音は名なしのまま。名を付ければ所見になる。最初の聴取で所見に署名はしない。",
              "ジューンの流すな、はまだドライブに貼られている。キャスはテープを残す。音と一緒に届いた指示は、音が分かるまで見えていろ。",
              "意味を書く前に、音の順を書く。意味は待てる。順は待てない。"
            ]
          },
          "next": "D18_02"
        },
        "D18_02": {
          "text": {
            "en": [
              "June knocks once on the glass and does not come in. The note was the instruction. The rest is Cass's.",
              "She can keep the file and check it. She can also decide an anonymous drive is a prank aimed at a memorial, and wipe it.",
              "Wiping would be clean. Clean is tempting on a night when the station wants warmth.",
              "Cass has wiped pranks before. Pranks usually come with a laugh attached. This drive came with an instruction to stay quiet. Quiet is not how a joke travels."
            ],
            "ja": [
              "ジューンが硝子を一度叩き、入ってこない。メモが指示だった。残りはキャスのものだ。",
              "ファイルを残して確かめることができる。無名のドライブは慰霊を狙った悪戯だとして、消すこともできる。",
              "消せばきれいになる。局が温かさを欲しがる夜には、きれいが誘惑だ。",
              "キャスは以前にも悪戯を消した。悪戯にはたいてい笑いが付いている。このドライブは、黙っていろという指示と一緒に来た。沈黙は、冗談の旅の仕方ではない。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Keep the clip",
                "ja": "音を残す"
              },
              "next": "D18_03",
              "set": {
                "D18.keptClip": true
              }
            },
            {
              "text": {
                "en": "Wipe it as a prank",
                "ja": "悪戯として消す"
              },
              "next": "D18_04",
              "set": {
                "D18.keptClip": false
              }
            }
          ]
        },
        "D18_03": {
          "text": {
            "en": [
              "She copies the file twice. One copy stays in the booth. One goes into her coat.",
              "She labels neither copy WARD. A name on a file is a promise the sound has not made.",
              "The second copy in her coat is insurance against a booth that can be locked. Cass has learned that stations have owners.",
              "June's shake of the head is not a no. It is a not yet. Cass can work with not yet.",
              "June looks through the glass and shakes her head. Cass lifts a finger: not yet."
            ],
            "ja": [
              "ファイルを二度複製する。一つはブースに残す。一つはコートへ入れる。",
              "どちらの複製にもウォードとは書かない。ファイルの名は、音がまだしていない約束だ。",
              "コートの二枚目の複製は、施錠されうるブースへの保険だ。キャスは、局にも持ち主がいると学んでいる。",
              "ジューンの首振りは、いいえではない。まだだ、だ。キャスはまだだ、と働ける。",
              "ジューンが硝子越しに首を振る。キャスは指を一本立てる。まだだ。"
            ]
          },
          "next": "D18_05"
        },
        "D18_04": {
          "text": {
            "en": [
              "The progress bar runs backward and the pier goes silent.",
              "Cass feels cleaner for a minute. Then she remembers the horn. Pranks usually want to be heard. This one arrived asking not to be.",
              "The blank drive is light in her hand. Lightness is not innocence. The count remains: horn, six minutes, weight.",
              "Cass writes the count from memory and underlines it. A wiped file can still leave a rundown if the host was listening.",
              "The drive is blank. The order of the sounds is still in her head. Wiping a file does not wipe a count."
            ],
            "ja": [
              "進行バーが戻り、桟橋が黙る。",
              "一分だけ、気分がきれいになる。それから汽笛を思い出す。悪戯はたいてい、聞かれたがる。これは、聞かないでくれと言って届いた。",
              "空のドライブは手の中で軽い。軽さは潔白ではない。数は残る。汽笛、六分、重さ。",
              "キャスは記憶から数を書き、線を引く。消されたファイルも、進行役が聞いていれば進行表を残せる。",
              "ドライブは空だ。音の順は、まだ頭にある。ファイルを消しても、数えたことは消えない。"
            ]
          },
          "next": "D18_05"
        },
        "D18_05": {
          "text": {
            "en": [
              "The old dispatcher still lives above the shuttered room. Mara Quinn took the call that night. Everyone in town knows that and no one asks her about it.",
              "The booth wall still has the dispatch number, written years ago in a hand that is not Cass's.",
              "Mara's number on the wall is written in pencil. Pencil, in this station, usually means temporary. This one has outlasted two hosts.",
              "Calling her would spend a private hour. Not calling would keep the station polite and the sound unmatched.",
              "Cass can call her. Or she can keep the station out of a private grief until she has a fact."
            ],
            "ja": [
              "古い通信士は、シャッターの下りた部屋の上にまだ住んでいる。あの夜、電話を取ったのはマラ・クインだ。町の誰もが知っていて、誰も聞かない。",
              "ブースの壁には、まだ通信室の番号がある。何年も前、キャスではない手で書かれた。",
              "壁のマラの番号は鉛筆だ。この局で鉛筆は、たいてい仮を意味する。この番号は、進行役を二人生き延びた。",
              "かければ、私的な時間を使う。かけなければ、局は礼儀正しく、音は合わないまま残る。",
              "キャスはかけられる。事実を持つまで、局を私的な喪から外しておくこともできる。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Call Mara Quinn",
                "ja": "マラ・クインに電話する"
              },
              "next": "D18_06",
              "set": {
                "D18.calledMara": true
              }
            },
            {
              "text": {
                "en": "Wait until the clip is checked",
                "ja": "音を確かめるまで待つ"
              },
              "next": "D18_07",
              "set": {
                "D18.calledMara": false
              }
            }
          ]
        },
        "D18_06": {
          "sfx": "phone",
          "text": {
            "en": [
              "Mara answers with her full name, as if the telephone were still a harbor instrument.",
              "Cass says she has harbor sound from the old night. She does not play it. The line clicks once, a small dry sound.",
              "Mara says, \"Then do not play it to me on a line that clicks.\"",
              "The click on the line is small. Mara treats it as a reason, not as atmosphere. Cass respects a person who can hear a tool.",
              "They hang up with nothing scheduled. Nothing scheduled is still more than the town has allowed that name and that sound to share for six years.",
              "They agree nothing. The call still happened."
            ],
            "ja": [
              "マラはフルネームで出る。電話がまだ港の器具であるかのように。",
              "キャスは、古い夜の港の音があると言う。流さない。回線が一度、小さく乾いた音を立てる。",
              "マラは言う。「なら、雑音の入る回線で聞かせないで」",
              "回線の雑音は小さい。マラはそれを雰囲気ではなく理由として扱う。道具を聞ける人を、キャスは尊重する。",
              "何も予定せずに切る。何も予定しないことも、町が六年、その名とその音に分け合わせなかったことよりは多い。",
              "何も合意しない。電話は、それでもあった。"
            ]
          },
          "next": "D18_08"
        },
        "D18_07": {
          "text": {
            "en": [
              "Cass writes MARA on the rundown and does not circle it.",
              "A fact first. Then a person.",
              "MARA without a circle is a reminder, not a plan. Cass leaves it that way so she cannot pretend the call already happened.",
              "The dispatch number stays on the wall. Not dialing is a choice she can still reverse. She leaves it reversible."
            ],
            "ja": [
              "キャスは進行表にマラと書き、丸では囲まない。",
              "先に事実。それから人。",
              "丸のないマラは、計画ではなく覚え書きだ。キャスはそのまま残す。もう電話したふりができないように。",
              "通信室の番号は壁に残る。かけないことは、まだ戻せる選択だ。戻せるままにしておく。"
            ]
          },
          "next": "D18_08"
        },
        "D18_08": {
          "text": {
            "en": [
              "The board clock says 18:28. Night Signal does not start until 21:00. There is a live weather break at 18:30.",
              "The clip would fit in a weather break. That is the danger.",
              "The weather break is two minutes long. Two minutes is enough to scare a town and not enough to explain a minute.",
              "Cass looks at the live light. The live light does not care about memorial week. It only cares whether a fader is open.",
              "A sound with no minute can be sold as atmosphere. Atmosphere is how a town stops asking."
            ],
            "ja": [
              "ボードの時計は十八時二十八分。ナイト・シグナルは二十一時まで始まらない。十八時三十分に、生の天気枠がある。",
              "その音は天気枠に入る。危険は、そこだ。",
              "天気枠は二分だ。二分は町を怖がらせるには足り、一分を説明するには足りない。",
              "キャスは生の灯を見る。生の灯は慰霊の週を気にしない。気にするのは、フェーダーが開いているかどうかだけだ。",
              "時刻のない音は、雰囲気として売れる。雰囲気は、町が問うのをやめるやり方だ。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Air the splash in the break",
                "ja": "天気枠で水音を流す"
              },
              "next": "D18_BE1"
            },
            {
              "text": {
                "en": "Read the weather only",
                "ja": "天気だけ読む"
              },
              "next": "D18_09"
            }
          ]
        },
        "D18_09": {
          "sfx": "click",
          "text": {
            "en": [
              "Wind after ten. No small-craft warning. Cass reads it cleanly.",
              "She does not mention a horn. The mic closes on weather, which is what the hour asked for.",
              "Wind after ten. Cass gives the numbers and not the harbor. After the mic closes she sits with the clip or with the silence, and writes CHECK before she writes AIR.",
              "After the mic closes she listens to the clip once more, if she kept it, or to the silence where it was."
            ],
            "ja": [
              "十時過ぎから風。小型船警報はなし。キャスはきれいに読む。",
              "汽笛には触れない。マイクは天気で閉じる。この時間が求めたのは、それだ。",
              "十時過ぎから風。キャスは数字を渡し、港は渡さない。マイクを閉じたあと、クリップか沈黙とともに座り、流す、の前に確かめる、と書く。",
              "マイクを閉じたあと、残していれば音をもう一度聞き、消していれば、そこにあった沈黙を聞く。"
            ]
          },
          "next": "D18_END"
        },
        "D18_BE1": {
          "bgm": "tense",
          "sfx": "horn",
          "text": {
            "en": [
              "She puts the splash on the air with no name and no date. The town hears a horn and a weight hitting water.",
              "The phones light before the weather break ends. None of the callers ask for a minute. They ask who allowed the sound.",
              "By 18:36 Pike Line has called the station owner. By 18:40 Night Signal is cancelled for the memorial evening.",
              "The phones ask for a culprit, not a time. Cass understands too late that a sound without a minute cannot defend itself.",
              "When Night Signal is cancelled, the booth still has power. Power without permission is only furniture.",
              "Cass still has questions. She no longer has a microphone."
            ],
            "ja": [
              "名も日付もなく、水音を電波に乗せる。町は汽笛と、水に落ちる重さを聞く。",
              "天気枠が終わる前に、電話が点く。かけてきた誰も、時刻は聞かない。誰がその音を許したかを聞く。",
              "十八時三十六分までに、パイク・ラインが局の持ち主へ電話する。十八時四十分、慰霊の夜のナイト・シグナルは取り消される。",
              "電話は時刻ではなく犯人を聞く。キャスは遅れて分かる。時刻のない音は、自分を弁護できない。",
              "ナイト・シグナルが取り消されても、ブースにはまだ電気がある。許可のない電気は、家具でしかない。",
              "キャスにはまだ問いがある。マイクは、もうない。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "A sound without a minute is only a scare. Check the horn before you spend the air.",
            "ja": "時刻のない音は、脅しにしかならない。電波を使う前に、汽笛を確かめよ。"
          }
        },
        "D18_END": {
          "text": {
            "en": [
              "19:00. June tapes a second note to the glass: IF YOU KEPT IT, MATCH THE HORN TO A LOG.",
              "Cass looks at the dispatch number written on the booth wall in an older hand.",
              "June's second note is shorter than the first. Match the horn to a log. Cass looks at the dispatch number and understands the next hour will have to leave the booth.",
              "A log is a public object. A horn without a log is only weather with a memory."
            ],
            "ja": [
              "十九時。ジューンが硝子に二枚目のメモを貼る。残したなら、汽笛を帳簿に合わせろ。",
              "キャスは、ブースの壁に古い手で書かれた通信室の番号を見る。",
              "ジューンの二枚目のメモは、一枚目より短い。汽笛を帳簿に合わせろ。キャスは通信室の番号を見て、次の時間がブースを出なければならないと分かる。",
              "帳簿は公の物だ。帳簿のない汽笛は、記憶を持った天気でしかない。"
            ]
          },
          "end": true
        }
      }
    },
    "D19": {
      "id": "D19",
      "protagonist": "D",
      "hour": 19,
      "title": {
        "en": "Match the horn",
        "ja": "汽笛を合わせる"
      },
      "summary": {
        "en": "Cass tries to pin the recording to a public time.",
        "ja": "キャスは録音を、公の時刻に留めようとする。"
      },
      "start": "D19_01",
      "after": [
        "C19"
      ],
      "nodes": {
        "D19_01": {
          "bg": "booth",
          "bgm": "radio",
          "cast": [
            "cass"
          ],
          "place": {
            "en": "Marrow FM",
            "ja": "マロウFM"
          },
          "text": {
            "en": [
              "June spreads the harbor's public horn schedule on the desk. The point horn sounds a test at 19:00 and a night mark at 23:00. On sailing nights it also answers the ferry.",
              "Cass checks the clock against the schedule. The test at 19:00 is still ahead. A test is not the sound on the clip.",
              "The public schedule is a clean sheet. Clean sheets are useful. They tell you what the harbor is willing to admit a horn can be.",
              "Cass copies the test time and the night mark. Neither is 23:41. The clip, if she still has it, will have to disagree with paper or remain weather.",
              "\"If your horn is the ferry's answer,\" June says, \"the log should show a departure.\""
            ],
            "ja": [
              "ジューンが港の公表汽笛時刻を机に広げる。岬の汽笛は十九時に試し、二十三時に夜の印を鳴らす。出港の夜は、船にも答える。",
              "キャスは時計を時刻表に合わせる。十九時の試しは、まだ先にある。試しは、クリップの音ではない。",
              "公表の時刻表はきれいな紙だ。きれいな紙は使える。港が、汽笛について認めてよいことを教える。",
              "キャスは試しの時刻と夜の印を写す。どちらも二十三時四十一分ではない。クリップがまだあるなら、紙と食い違うか、天気のまま残るかだ。",
              "「その汽笛が船への返事なら」とジューンは言う。「帳簿に出港があるはず」"
            ]
          },
          "next": "D19_02"
        },
        "D19_02": {
          "if": "C19.heardClip",
          "then": "D19_03",
          "else": "D19_04"
        },
        "D19_03": {
          "text": {
            "en": [
              "Mara did not give Cass a number. She gave her a silence after the horn. Cass trusts that silence more than a comment.",
              "\"She knew the cough,\" Cass says. \"That is not proof. It is a direction.\"",
              "Mara's silence after the horn was longer than politeness. Cass writes that as observation, not as a quote. Quotes can be denied. Observations can be checked.",
              "June writes DIRECTION on the rundown and does not underline it."
            ],
            "ja": [
              "マラはキャスに数字を渡さなかった。汽笛のあとの沈黙を渡した。キャスはコメントより、その沈黙を信じる。",
              "「あの咳を知っていた」とキャスは言う。「証明ではない。方向だ」",
              "汽笛のあとのマラの沈黙は、礼儀より長かった。キャスはそれを引用ではなく観察として書く。引用は否定できる。観察は確かめられる。",
              "ジューンは進行表に方向と書き、線は引かない。"
            ]
          },
          "next": "D19_05"
        },
        "D19_04": {
          "text": {
            "en": [
              "Cass has not put the sound in Mara's room. She will have to match it with paper.",
              "Paper is slower than a face. It is also harder to deny later.",
              "Paper is slower. Cass accepts the slowness. A memorial night is long enough for a slow match if she does not spend the sound early."
            ],
            "ja": [
              "キャスはその音をマラの部屋へ持っていない。紙で合わせるしかない。",
              "紙は顔より遅い。あとから否定するのも、より難しい。",
              "紙は遅い。キャスはその遅さを受け入れる。音を早く使わなければ、慰霊の夜は遅い一致に足りる長さだ。"
            ]
          },
          "next": "D19_05"
        },
        "D19_05": {
          "if": "D18.keptClip",
          "then": "D19_06",
          "else": "D19_08"
        },
        "D19_06": {
          "if": "C18.openedLog",
          "then": "D19_07",
          "else": "D19_08"
        },
        "D19_07": {
          "set": {
            "D19.matchedHorn": true
          },
          "text": {
            "en": [
              "The public log, which Mara has left on the dispatch shelf for the memorial, says 23:47. The horn interval on the clip does not.",
              "June times the fog bell. Six minutes short of the published leaving.",
              "Cass writes the two times side by side. She does not write a cause. A match is not a motive.",
              "The public log says 23:47 because that is what a memorial is allowed to read. June's timing does not care what a memorial is allowed to read.",
              "Cass writes both times and leaves a blank where a cause would go. Cause is a later hour. Match is this one.",
              "Cass writes MATCH on the rundown and does not celebrate. A match is only a door."
            ],
            "ja": [
              "慰霊のためにマラが通信室の棚へ出した公表帳簿は、二十三時四十七分と言う。クリップの汽笛の間隔は、そう言わない。",
              "ジューンが霧鐘を計る。公表の出港より六分短い。",
              "キャスは二つの時刻を並べて書く。原因は書かない。一致は動機ではない。",
              "公表の帳簿が二十三時四十七分と言うのは、慰霊が読んでよいのがそれだからだ。ジューンの計測は、慰霊が読んでよいことを気にしない。",
              "キャスは両方の時刻を書き、原因が入る場所を空ける。原因はあとの時間だ。一致は、この時間だ。",
              "キャスは進行表に一致と書き、祝わない。一致は扉でしかない。"
            ]
          },
          "next": "D19_09"
        },
        "D19_08": {
          "set": {
            "D19.matchedHorn": false
          },
          "text": {
            "en": [
              "Without the clip, or without a log she is allowed to time against, the horn remains a rumor with good acoustics.",
              "June can still hear the interval in her head. A head is not a rundown.",
              "Without a clip or without a log she can time against, Cass cannot put MATCH on the rundown. She writes UNMATCHED and does not dress the word up.",
              "An unmatched horn can still be true. It cannot yet be spent.",
              "Cass keeps the rundown blank where the minute should be."
            ],
            "ja": [
              "クリップがないか、合わせてよい帳簿がないとき、汽笛は音響のいい噂のまま残る。",
              "ジューンはまだ間隔を頭で聞ける。頭は進行表ではない。",
              "クリップがないか、合わせてよい帳簿がないとき、キャスは進行表に一致とは書けない。不一致と書き、その語を飾らない。",
              "一致しない汽笛も、真実ではありうる。まだ使えないだけだ。",
              "キャスは、時刻が入るべき場所を進行表で空けておく。"
            ]
          },
          "next": "D19_09"
        },
        "D19_09": {
          "text": {
            "en": [
              "The station owner calls. Pike Line has asked whether Night Signal will mention \"old accidents.\"",
              "The owner uses the company's phrase. Cass writes the phrase down and does not adopt it.",
              "Old accidents is a phrase that makes a death into weather. Cass writes it in quotation marks so she will not start saying it by mistake.",
              "The owner wants a promise. Promises are how stations stay open. Cass has to decide whether open is the same as honest.",
              "Cass can promise a soft memorial. She can also refuse to promise."
            ],
            "ja": [
              "局の持ち主が電話する。パイク・ラインが、ナイト・シグナルは「古い事故」に触れるのかと聞いた。",
              "持ち主は会社の言い方を使う。キャスはその言い方を書き、採用しない。",
              "古い事故、は、死を天気にする言い方だ。キャスは引用符を付けて書く。間違って口にしないために。",
              "持ち主は約束を欲しがる。約束は、局が開いたままいるやり方だ。キャスは、開いていることと正直であることが同じかを決めなければならない。",
              "キャスは柔らかい慰霊を約束できる。約束を拒むこともできる。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Confront Pike on the phone",
                "ja": "電話でパイクに詰め寄る"
              },
              "next": "D19_BE1"
            },
            {
              "text": {
                "en": "Promise only the bell time",
                "ja": "鐘の時刻だけ約束する"
              },
              "next": "D19_10"
            }
          ]
        },
        "D19_10": {
          "text": {
            "en": [
              "\"We will mark 11:47,\" Cass says. \"That is the published time.\"",
              "She does not say it is the true one.",
              "Published time is a phrase the owner can repeat to Pike Line. Cass lets him have the phrase. She keeps the question.",
              "The owner accepts the sentence because it sounds like cooperation. Cass lets it sound that way."
            ],
            "ja": [
              "「十一時四十七分を記します」とキャスは言う。「公表の時刻です」",
              "それが本当の時刻だとは言わない。",
              "公表の時刻、は、持ち主がパイク・ラインに繰り返せる言い方だ。キャスはその言い方を渡し、問いは残す。",
              "持ち主はその文を受け入れる。協力に聞こえるからだ。キャスは、そう聞こえるままにする。"
            ]
          },
          "next": "D19_END"
        },
        "D19_BE1": {
          "bgm": "tense",
          "text": {
            "en": [
              "Cass tells Pike she has harbor sound that breaks his minute.",
              "He thanks her for the warning. By twenty hundred the owner has the booth key and a lawyer's letter.",
              "June is told the booth is closed for maintenance. Maintenance, tonight, means silence.",
              "Pike's thanks arrives before the lawyer's letter. Thanks is the first lock.",
              "June tapes a blank sheet to the glass. Blank is what maintenance looks like when the company is finished being polite.",
              "The clip, if it still exists, is now a private possession in a building she cannot enter."
            ],
            "ja": [
              "キャスはパイクに、彼の時刻を崩す港の音があると告げる。",
              "彼は警告に礼を言う。二十時までに、持ち主はブースの鍵と弁護士の手紙を持つ。",
              "ジューンは、ブースは保守のため閉じると言われる。今夜の保守とは、沈黙のことだ。",
              "パイクの礼は、弁護士の手紙より先に着く。礼は最初の錠だ。",
              "ジューンが硝子に白紙を貼る。会社が礼儀を終えたとき、保守は白紙の顔をする。",
              "クリップがまだ存在するなら、それは彼女の入れない建物の私物になった。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "Tell the man who needs the minute kept that you can break it, and he will break your hour instead.",
            "ja": "時刻を守りたい男に、崩せると告げれば、代わりにあなたの時間が崩される。"
          }
        },
        "D19_END": {
          "if": "B19.metCass",
          "then": "D19_END2",
          "else": "D19_END3"
        },
        "D19_END2": {
          "text": {
            "en": [
              "19:57. Nell's number is on the rundown now. 1147, unpunched.",
              "Cass does not call her. Not until the horn has a minute she can defend.",
              "Nell's number stays off the air. Cass writes SISTER beside it and then crosses out SISTER. A relationship is not a segment either.",
              "A sister's sentence is not a broadcast. Cass leaves it where Nell put it: off the air."
            ],
            "ja": [
              "十九時五十七分。進行表にネルの番号がある。1147、穴なし。",
              "キャスはかけない。汽笛に、守れる時刻がつくまで。",
              "ネルの番号は電波の外に残る。キャスはその横に妹と書き、妹を消す。関係もコーナーではない。",
              "妹の文は放送ではない。キャスは、ネルが置いた場所に残す。電波の外に。"
            ]
          },
          "end": true
        },
        "D19_END3": {
          "text": {
            "en": [
              "19:57. The pier is only lights from this height.",
              "Cass writes HOLD CLIP in the margin, whether she still has it or not.",
              "From the booth the pier is only lights. Lights cannot tell her whether a sister spoke. The rundown will have to wait for paper, not for rumor.",
              "If the clip is gone, the margin still remembers that there was something to hold."
            ],
            "ja": [
              "十九時五十七分。この高さから、桟橋は灯でしかない。",
              "キャスは余白にクリップ保留と書く。まだ持っているかどうかにかかわらず。",
              "ブースから、桟橋は灯でしかない。灯は、妹が話したかどうかを教えない。進行表は噂ではなく、紙を待たなければならない。",
              "クリップがなくても、余白は、保留すべきものがあったことを覚えている。"
            ]
          },
          "end": true
        }
      }
    },
    "D20": {
      "id": "D20",
      "protagonist": "D",
      "hour": 20,
      "title": {
        "en": "Hold",
        "ja": "保留"
      },
      "summary": {
        "en": "Cass can spend the clip early, or keep it for the bell.",
        "ja": "キャスはクリップを早く使うか、鐘まで残すかを選べる。"
      },
      "start": "D20_01",
      "nodes": {
        "D20_01": {
          "bg": "booth",
          "bgm": "radio",
          "cast": [
            "cass"
          ],
          "place": {
            "en": "Marrow FM",
            "ja": "マロウFM"
          },
          "text": {
            "en": [
              "Night Signal will carry the memorial. The owner wants warmth. June wants levels.",
              "The rundown already has weather, names, and a gap where a minute might go. Cass has not filled the gap.",
              "Warmth is what the owner sells to sponsors. Levels are what June sells to the ear. Cass has to sell a minute to a town that has practiced another one.",
              "The gap in the rundown is two lines wide. She leaves it two lines wide.",
              "Cass wants a minute that can survive a lawyer."
            ],
            "ja": [
              "[[Night Signal]]が慰霊を運ぶ。持ち主は温かさを欲しがる。ジューンはレベルを欲しがる。",
              "進行表にはすでに天候と名と、一分が入るかもしれない空きがある。キャスは空きを埋めていない。",
              "温かさは、持ち主がスポンサーに売るものだ。レベルは、ジューンが耳に売るものだ。キャスは、別の一分を練習してきた町に、一分を売らなければならない。",
              "進行表の空きは二行分ある。二行分のまま残す。",
              "キャスは、弁護士に耐える一分が欲しい。"
            ]
          },
          "next": "D20_02"
        },
        "D20_02": {
          "if": "D18.keptClip",
          "then": "D20_03",
          "else": "D20_05"
        },
        "D20_03": {
          "if": "D19.matchedHorn",
          "then": "D20_04",
          "else": "D20_05"
        },
        "D20_04": {
          "text": {
            "en": [
              "The horn is six minutes early. Cass has the match. She can hold the file until the bell, or send it to Pike \"for comment\" and call that journalism.",
              "June says comment is how a file leaves a booth. Cass knows that. Knowing does not make the choice smaller.",
              "Sending the file for comment would look like procedure. Procedure is how a clip becomes someone else's property before the bell.",
              "Cass has the match. A match held is still a match. A match sent away is a story the company can edit."
            ],
            "ja": [
              "汽笛は六分早い。キャスには一致がある。ファイルを鐘まで保留することも、「コメントのため」とパイクへ送り、それを報道と呼ぶこともできる。",
              "ジューンは、コメントとはファイルがブースを出るやり方だと言う。キャスは知っている。知っていても、選択は小さくならない。",
              "コメントのためにファイルを送ることは、手続きに見える。手続きは、鐘の前にクリップが他人の物になるやり方だ。",
              "キャスには一致がある。保留した一致は、まだ一致だ。手放した一致は、会社が編集できる話になる。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Hold the clip for the bell",
                "ja": "クリップを鐘まで残す"
              },
              "next": "D20_06",
              "set": {
                "D20.heldClip": true
              }
            },
            {
              "text": {
                "en": "Send the file to Pike for comment",
                "ja": "コメントのためファイルをパイクへ送る"
              },
              "next": "D20_BE1"
            }
          ]
        },
        "D20_05": {
          "set": {
            "D20.heldClip": false
          },
          "text": {
            "en": [
              "There is no matched clip to hold. Cass builds a memorial program out of weather, names, and the published time.",
              "If the clip was wiped, she still has the order of sounds in her head. A program cannot air a memory.",
              "A memorial program without the horn can still be competent. Competence is not the same as the minute she counted at eighteen hundred.",
              "Cass leaves the gap. If the night produces a better fact later, the rundown will have a place for it.",
              "She leaves a gap in the rundown anyway. Gaps are honest."
            ],
            "ja": [
              "保留できる、一致したクリップはない。キャスは天候と名と公表の時刻で慰霊番組を組む。",
              "クリップを消していても、音の順はまだ頭にある。番組は記憶を流せない。",
              "汽笛のない慰霊番組も、有能ではありうる。有能であることと、十八時に数えた一分は同じではない。",
              "キャスは空きを残す。夜があとでもっとよい事実を出せば、進行表にはその場所がある。",
              "それでも進行表に空きを残す。空きは正直だ。"
            ]
          },
          "next": "D20_07"
        },
        "D20_06": {
          "text": {
            "en": [
              "She writes HOLD until 23:40. June copies the file to the playout machine and labels it FOG, not WARD.",
              "\"If we are wrong,\" June says, \"we have played weather.\"",
              "\"If we are right,\" Cass says, \"we have played a minute.\"",
              "FOG is a dull label. Dull labels survive curious hands. Cass initials the hold time and does not initial a name.",
              "June checks the playout path twice. A held file that cannot play is only a private conviction.",
              "The label is a kindness to the file. It is also a way to keep a name off a machine that other people can open."
            ],
            "ja": [
              "二十三時四十分まで保留、と書く。ジューンはファイルを送出機へ写し、ウォードではなく霧とラベルする。",
              "「間違っていたら」とジューンは言う。「天候を流したことになる」",
              "「合っていたら」とキャスは言う。「一分を流したことになる」",
              "霧は退屈なラベルだ。退屈なラベルは、好奇心の手を生き残る。キャスは保留時刻にイニシャルを入れ、名には入れない。",
              "ジューンは送出の経路を二度確かめる。再生できない保留ファイルは、私的な確信でしかない。",
              "ラベルはファイルへの親切だ。他人が開ける機械から、名を外しておくやり方でもある。"
            ]
          },
          "next": "D20_07"
        },
        "D20_07": {
          "text": {
            "en": [
              "The owner leans in. \"No surprises.\"",
              "Cass nods at the clock. The clock is not Pike Line.",
              "No surprises is another company phrase. Cass nods at the clock instead of at the phrase. Start times are public. Surprises are only what a false minute calls a correction.",
              "She does not promise the owner a feeling. She promises him a start time. Start times are easier to keep."
            ],
            "ja": [
              "持ち主が身を乗り出す。「驚かせるな」",
              "キャスは時計に頷く。時計はパイク・ラインではない。",
              "驚かせるな、も会社の言い方だ。キャスはその言い方ではなく時計に頷く。開始時刻は公だ。驚きとは、偽の一分が訂正を呼ぶときの言葉でしかない。",
              "持ち主に気持ちは約束しない。開始時刻を約束する。開始時刻のほうが守りやすい。"
            ]
          },
          "next": "D20_END"
        },
        "D20_BE1": {
          "bgm": "tense",
          "text": {
            "en": [
              "Pike replies within ten minutes. The file is a private harbor recording. Playing it will be theft. The station owner agrees before Cass can answer.",
              "The playout machine is wiped. Comment, in this town, means confiscation.",
              "The owner's agreement is quick. Quick agreement is how a station stays in a company's good weather.",
              "Cass still has the question. A question without the file is a private weather of her own.",
              "Cass still has the question. The file that could have answered it is no longer hers to hold."
            ],
            "ja": [
              "パイクは十分以内に返す。ファイルは港の私的な録音だ。流せば窃盗になる。キャスが答える前に、局の持ち主が同意する。",
              "送出機は消される。この町でコメントとは、没収のことだ。",
              "持ち主の同意は早い。早い同意は、局が会社のよい天気に残るやり方だ。",
              "キャスにはまだ問いがある。ファイルのない問いは、彼女自身の私的な天気だ。",
              "キャスにはまだ問いがある。答えられたはずのファイルは、もう彼女が保留できるものではない。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "Asking the company for comment is how a clip leaves your hands.",
            "ja": "会社にコメントを求めることが、クリップが手を離れるやり方だ。"
          }
        },
        "D20_END": {
          "text": {
            "en": [
              "20:55. From the booth window the cold store is a dark door.",
              "Cass writes one question for 21:00: who has the key, and who had it six years ago.",
              "The cold store from this height is a dark rectangle. Cass writes KEY under the gap in the rundown. A key is smaller than a horn and may be the thing that lets the horn become a minute.",
              "A key is a smaller object than a horn. It may be the object that makes the horn usable."
            ],
            "ja": [
              "二十時五十五分。ブースの窓から、冷蔵室は暗い扉だ。",
              "キャスは二十一時のための問いを一つ書く。鍵を持っているのは誰か。六年前に持っていたのは誰か。",
              "この高さから、冷蔵室は暗い長方形だ。キャスは進行表の空きの下に鍵と書く。鍵は汽笛より小さく、汽笛を一分にできる物かもしれない。",
              "鍵は汽笛より小さい物だ。汽笛を使える物にするのは、その物かもしれない。"
            ]
          },
          "end": true
        }
      }
    },
    "D21": {
      "id": "D21",
      "protagonist": "D",
      "hour": 21,
      "title": {
        "en": "Playout",
        "ja": "送出"
      },
      "summary": {
        "en": "Cass decides whether the station will still have a feed at the bell.",
        "ja": "キャスは、鐘のときにも局が回線を持っているかを決める。"
      },
      "start": "D21_01",
      "nodes": {
        "D21_01": {
          "bg": "booth",
          "bgm": "radio",
          "cast": [
            "cass"
          ],
          "place": {
            "en": "Marrow FM",
            "ja": "マロウFM"
          },
          "text": {
            "en": [
              "June has the levels. The owner has the key. Cass has the rundown.",
              "Night Signal is close. The memorial feed to the pier speakers is already patched, waiting for a voice.",
              "The pier feed hisses once and settles. June calls the hiss acceptable. Cass calls it a reminder that a feed can be cut by someone who is not in the booth.",
              "Safety is the word the owner uses for the password. Cass has heard safety used for silence before.",
              "At 21:20 the owner asks for the playout password, \"for safety.\""
            ],
            "ja": [
              "ジューンがレベルを持つ。持ち主が鍵を持つ。キャスが進行表を持つ。",
              "ナイト・シグナルは近い。桟橋のスピーカーへの慰霊回線はすでに繋がり、声を待っている。",
              "桟橋の回線が一度鳴り、落ち着く。ジューンはその音を許容と呼ぶ。キャスは、ブースにいない誰かにも回線は切れる、という覚え書きと呼ぶ。",
              "安全は、持ち主がパスワードに使う語だ。キャスは、安全が沈黙に使われるのを前にも聞いた。",
              "二十一時二十分、持ち主が「安全のため」送出のパスワードを求める。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Give the owner the password",
                "ja": "持ち主にパスワードを渡す"
              },
              "next": "D21_BE1"
            },
            {
              "text": {
                "en": "Keep the password with June",
                "ja": "パスワードはジューンに残す"
              },
              "next": "D21_02"
            }
          ]
        },
        "D21_02": {
          "if": "D20.heldClip",
          "then": "D21_03",
          "else": "D21_05"
        },
        "D21_03": {
          "text": {
            "en": [
              "The held clip is still labeled FOG. Cass can arm the feed so the pier speakers and the radio carry the same minute.",
              "June checks the patch twice. A memorial feed that fails is worse than a feed that never promised anything.",
              "Arming the feed means the pier and the radio can hear the same horn. Not arming it means the program can stay warm and the minute can stay unpublished.",
              "June waits with her hand off the cut switch. Waiting is her way of asking Cass to choose."
            ],
            "ja": [
              "保留したクリップは、まだ霧とラベルされている。キャスは回線を構え、桟橋のスピーカーとラジオが同じ一分を運ぶようにできる。",
              "ジューンは接続を二度確かめる。失敗する慰霊回線は、何も約束しなかった回線より悪い。",
              "回線を構えるとは、桟橋とラジオが同じ汽笛を聞けるということだ。構えなければ、番組は温かいまま、一分は公表されないまま残れる。",
              "ジューンは切断スイッチから手を離して待つ。待つことが、キャスに選べという彼女の聞き方だ。"
            ]
          },
          "choices": [
            {
              "text": {
                "en": "Arm the feed for the bell",
                "ja": "鐘のために回線を構える"
              },
              "next": "D21_04",
              "set": {
                "D21.feedReady": true
              }
            },
            {
              "text": {
                "en": "Keep the program to the published bell",
                "ja": "番組を公表の鐘に留める"
              },
              "next": "D21_05",
              "set": {
                "D21.feedReady": false
              }
            }
          ]
        },
        "D21_04": {
          "cast": [
            "cass"
          ],
          "text": {
            "en": [
              "June nods. \"If someone on the pier says a different time, I will not cut you.\"",
              "Cass writes 23:41 in pencil on the rundown, under the printed 23:47.",
              "Pencil under the printed time is a small rebellion the rundown can hold. Cass does not say 23:41 on the air yet. She only makes a place where the true minute can arrive.",
              "Pencil, she thinks, is a better instrument than ink when a minute may still have to change."
            ],
            "ja": [
              "ジューンが頷く。「桟橋で誰かが違う時刻を言っても、切らない」",
              "キャスは進行表の、印刷された二十三時四十七分の下に、鉛筆で二十三時四十一分と書く。",
              "印刷された時刻の下の鉛筆は、進行表が持てる小さな反抗だ。キャスはまだ二十三時四十一分を電波に出さない。本当の一分が着ける場所を作るだけだ。",
              "一分がまだ変わりうるとき、鉛筆はインクよりよい道具だ、と彼女は思う。"
            ]
          },
          "next": "D21_END"
        },
        "D21_05": {
          "set": {
            "D21.feedReady": false
          },
          "text": {
            "en": [
              "The program will mark 11:47 and stop. Cass tells herself this is caution. It is also a closed door.",
              "June leaves the FOG label where it is, if the file still exists. A label is not a broadcast.",
              "11:47 will be easy to say. Ease is the warning. Cass says the published time to herself and hears how finished it sounds.",
              "If the file still exists, FOG remains a label. A label is not a feed. She knows the difference and chooses the smaller hour anyway."
            ],
            "ja": [
              "番組は十一時四十七分を記して終わる。キャスは、これを慎重さだと言い聞かせる。閉じた扉でもある。",
              "ファイルがまだあるなら、ジューンは霧のラベルをそのままにする。ラベルは放送ではない。",
              "十一時四十七分は言いやすい。言いやすさが警告だ。キャスは公表の時刻を自分に言い、どれほど終わったように聞こえるかを聞く。",
              "ファイルがまだあるなら、霧はラベルのまま残る。ラベルは回線ではない。違いを知っていて、それでもより小さい時間を選ぶ。"
            ]
          },
          "next": "D21_END"
        },
        "D21_BE1": {
          "bgm": "tense",
          "text": {
            "en": [
              "The owner takes the password and calls it stewardship. At 21:40 the pier feed is switched to a recorded hymn.",
              "Night Signal will still speak. It will not be able to carry a horn, a wall, or a correction.",
              "The hymn starts early on the pier speakers. A hymn can fill a minute so completely that no question fits beside it.",
              "Cass still has the microphone. The town will hear her voice and not the harbor. That is what safety has purchased.",
              "Cass has a voice and no path to the town."
            ],
            "ja": [
              "持ち主はパスワードを取り、管理と呼ぶ。二十一時四十分、桟橋の回線は録音の賛美歌に切り替わる。",
              "ナイト・シグナルはまだ話す。汽笛も、壁も、訂正も運べない。",
              "桟橋のスピーカーで、賛美歌が早く始まる。賛美歌は一分を完全に埋め、問いがその横に入れなくなる。",
              "キャスにはまだマイクがある。町は彼女の声を聞き、港は聞かない。安全が買ったのは、それだ。",
              "キャスには声があり、町へ届く道がない。"
            ]
          },
          "badEnd": true,
          "hint": {
            "en": "A password given away for safety will be used to keep the minute safe from you.",
            "ja": "安全のために渡したパスワードは、一分をあなたから守るために使われる。"
          }
        },
        "D21_END": {
          "text": {
            "en": [
              "21:59. The booth clock and the pier clock agree for once.",
              "The disagreement is older than tonight. It is six minutes wide, and it is waiting for the bell.",
              "For one minute the clocks agree. The older disagreement does not. Cass puts the rundown where her eyes can find it without leaving the mic. The bell will not offer a rehearsal.",
              "Cass puts the rundown where she can see it from the mic. The bell will not wait for a second reading."
            ],
            "ja": [
              "二十一時五十九分。ブースの時計と桟橋の時計が、一度だけ一致する。",
              "食い違いは今夜より古い。幅は六分で、鐘を待っている。",
              "一分だけ、時計が一致する。より古い食い違いは、一致しない。キャスは、マイクを離れずに目が見つけられる場所へ進行表を置く。鐘はリハーサルをくれない。",
              "キャスは、マイクから見える場所に進行表を置く。鐘は、二度目の読みを待たない。"
            ]
          },
          "end": true
        }
      }
    },
    "F22": {
      "id": "F22",
      "protagonist": "F",
      "hour": 22,
      "title": {
        "en": "The 11:47",
        "ja": "十一時四十七分"
      },
      "summary": {
        "en": "The bell is scheduled for the published minute. The night decides which minute is read.",
        "ja": "鐘は公表の一分に予定されている。どの一分が読まれるかは、夜が決める。"
      },
      "start": "F22_01",
      "nodes": {
        "F22_01": {
          "bg": "memorial",
          "bgm": "bell",
          "sfx": "bell",
          "place": {
            "en": "Memorial pier · 22:00",
            "ja": "慰霊の桟橋 · 二十二時"
          },
          "text": {
            "en": [
              "The path fills before the bell. Memorial cards. Wet rope. The Star sits dark and ready to be sold.",
              "Volunteers pass cards along the rope. The printed bell is neat. The pier under it is not.",
              "Cass has the pier feed or she does not. Mara has the book or she does not. Nell has the two halves of a ticket. Rowan has the hour he managed to keep.",
              "Harlan Pike welcomes the town to a clean remembrance.",
              "The memorial path is brighter than the working path. Brightness is part of the sale. People walk toward light when they have been asked to remember.",
              "Pike's welcome is warm enough to be quoted in the morning paper. He does not mention a crate, a lock, or a pencil. Warmth is how those objects stay off a program.",
              "Four people stand in the crowd with different pieces of the same six minutes. The bell rope hangs still. Stillness, tonight, is only a delay.",
              "He speaks of dignity, of weather six years ago, of a boy the town has already agreed how to mourn. The agreement is the thing he is selling with the route."
            ],
            "ja": [
              "鐘の前に、道が埋まる。慰霊カード。濡れた綱。スターは暗く、売られる用意ができている。",
              "手伝いが綱に沿ってカードを配る。刷られた鐘はきれいだ。その下の桟橋は、そうではない。",
              "キャスは桟橋の回線を持っているか、持っていない。マラは帳簿を持っているか、持っていない。ネルは切符の両方を持っている。ローワンは、守りきった時間を持っている。",
              "ハーラン・パイクが、きれいな追悼へ町を迎える。",
              "慰霊の道は作業の道より明るい。明るさは売却の一部だ。思い出せと言われれば、人は光のほうへ歩く。",
              "パイクの歓迎は、朝の新聞に引用できるほど温かい。箱も、錠も、鉛筆も言わない。温かさは、それらの物を番組から外しておくやり方だ。",
              "四人は、同じ六分の違う欠片を持って人混みに立つ。鐘の綱は静止している。今夜の静止は、遅れでしかない。",
              "品位の話、六年前の天候の話、町がすでに悼み方に合意した少年の話をする。合意こそ、彼が航路と一緒に売っているものだ。"
            ]
          },
          "next": "F22_02"
        },
        "F22_02": {
          "if": "C21.willRead",
          "then": "F22_READ",
          "else": "F22_NOREAD"
        },
        "F22_READ": {
          "cast": [
            "mara"
          ],
          "text": {
            "en": [
              "Mara steps to the rope with two cards. She reads the second one first.",
              "\"The ferry left at 23:41. I wrote 23:47 because I was told to. Eli Ward was not listed by his own ticket.\"",
              "The second card is less neat. Mara holds it where the lamp can help the numbers. She does not raise her voice. A correction does not need volume. It needs to be the writer's voice.",
              "Someone in the crowd laughs once, the short laugh of a person who thinks a reader has made a mistake. Then the laugh has nowhere to go. The minute has been said.",
              "The crowd does not answer at once. A clean minute has had six years to become furniture."
            ],
            "ja": [
              "マラは二枚のカードを持って綱へ出る。先に、二枚目を読む。",
              "「船は二十三時四十一分に出た。言われたので、二十三時四十七分と書いた。イーライ・ウォードは、自分の切符で名簿に載ったのではない」",
              "二枚目のカードは、より整っていない。マラは、灯が数字を助ける場所に持つ。声は上げない。訂正に音量は要らない。書いた人の声が要る。",
              "人混みの誰かが一度笑う。読み手が間違えたと思った人の、短い笑いだ。それから笑いは行き場を失う。一分は、言われてしまった。",
              "人混みはすぐには答えない。きれいな一分は、家具になるのに六年あった。"
            ]
          },
          "next": "F22_03"
        },
        "F22_NOREAD": {
          "cast": [
            "mara"
          ],
          "text": {
            "en": [
              "Mara reads the public line. 23:47. Sailed. 1147.",
              "Her voice is the same voice as six years ago. The town accepts it because it has practiced.",
              "23:47 leaves Mara's mouth in the old order. The crowd receives it as weather. Practiced minutes do not ask to be believed. They only ask to be repeated.",
              "Pike thanks her quickly. Speed is how a public line is sealed before anyone can tilt a page in public.",
              "Pike thanks her before the last number has finished leaving her mouth."
            ],
            "ja": [
              "マラは公表の行を読む。二十三時四十七分。出港。1147。",
              "声は、六年前と同じ声だ。町は、練習してきたので受け入れる。",
              "二十三時四十七分が、古い順でマラの口を出る。人混みはそれを天気として受け取る。練習した一分は、信じよとは求めない。繰り返せと求めるだけだ。",
              "パイクは早く礼を言う。速さは、誰かが人前で頁を傾ける前に、公表の行を封じるやり方だ。",
              "最後の数字が口を出終わる前に、パイクが礼を言う。"
            ]
          },
          "next": "F22_10"
        },
        "F22_03": {
          "if": "D21.feedReady&&D20.heldClip&&D19.matchedHorn",
          "then": "F22_AIR",
          "else": "F22_NOAIR"
        },
        "F22_AIR": {
          "sfx": "horn",
          "cast": [
            "cass"
          ],
          "text": {
            "en": [
              "The pier speakers take the horn. June does not cut the feed.",
              "Cass says only, \"That horn is six minutes before the published leaving.\"",
              "The splash follows. Tom, if he is listening, knows the weight of a crate.",
              "The horn arrives in the pier speakers with the old cough. People who grew up on this water turn their heads before they decide what the sound means.",
              "Cass gives the interval and stops. Stopping is the discipline. A host who adds a body to a splash has written a finding she cannot sign.",
              "June keeps the feed open. The booth clock and the pier clock, for this minute, are carrying the same sound.",
              "Cass does not call the splash a body. The night has already had enough invented weights."
            ],
            "ja": [
              "桟橋のスピーカーが汽笛を受ける。ジューンは回線を切らない。",
              "キャスはただ言う。「その汽笛は、公表の出港より六分前です」",
              "水音が続く。トムが聞いていれば、箱の重さを知っている。",
              "汽笛は古い咳とともに桟橋のスピーカーへ着く。この水で育った人は、音の意味を決める前に顔を向ける。",
              "キャスは間隔を渡し、止まる。止まることが規律だ。水音に体を足す進行役は、署名できない所見を書いたことになる。",
              "ジューンは回線を開けたままにする。この一分、ブースの時計と桟橋の時計は、同じ音を運んでいる。",
              "キャスは水音を体とは呼ばない。夜は、作られた重さをすでに十分持っている。"
            ]
          },
          "next": "F22_04"
        },
        "F22_NOAIR": {
          "text": {
            "en": [
              "The speakers carry the hymn or the weather. The horn stays in whatever file survived.",
              "Mara's correction stands in the air without a sound to prove it.",
              "Without the horn, Mara's correction has to stand on a voice alone. Voices can be called grief. Sounds are harder to rename.",
              "The speakers play something harmless. Harmless is what a company buys when it cannot buy silence.",
              "A sentence without a sound can still be true. It is harder for a crowd to keep."
            ],
            "ja": [
              "スピーカーは賛美歌か天候を運ぶ。汽笛は、生き残ったファイルの中に残る。",
              "マラの訂正は、証明する音なしに空中に立つ。",
              "汽笛がなければ、マラの訂正は声だけで立たなければならない。声は悲しみと呼ばれる。音は、名を付け替えにくい。",
              "スピーカーは無害な何かを流す。無害は、沈黙を買えないときに会社が買うものだ。",
              "音のない文も、真実ではありうる。人混みが保つのは、より難しい。"
            ]
          },
          "next": "F22_04"
        },
        "F22_04": {
          "if": "B21.willSpeak",
          "then": "F22_SPEAK",
          "else": "F22_NOSPEAK"
        },
        "F22_SPEAK": {
          "cast": [
            "nell"
          ],
          "text": {
            "en": [
              "Nell holds up the unpunched stub. She does not give a speech.",
              "\"He wrote 23:41 on the cold-store wall. He was not on the rail.\"",
              "The stub is small in her raised hand. Small objects can still stop a crowd if the hand does not shake for the wrong reason.",
              "Nell says the wall and the rail and nothing about dawn. The wall is what she saw. Dawn is a sentence for someone who found a door and has not yet spent it.",
              "She lowers the stub. The unpunched square is still clean. Clean, tonight, means unused. Unused means he did not board.",
              "She does not say what dawn found. The wall is enough for this minute."
            ],
            "ja": [
              "ネルはパンチのない半券を掲げる。演説はしない。",
              "「彼は冷蔵室の壁に二十三時四十一分と書いた。手すりにはいなかった」",
              "掲げた手の中で、半券は小さい。手が間違った理由で震えなければ、小さい物も人混みを止められる。",
              "ネルは壁と手すりを言い、夜明けのことは言わない。壁は彼女が見たものだ。夜明けは、扉を見つけた人が、まだ使っていない文だ。",
              "半券を下ろす。パンチの枠はまだきれいだ。今夜、きれいとは使われていないことだ。使われていないとは、彼が乗らなかったことだ。",
              "夜明けが見つけたことは言わない。この一分には、壁で足りる。"
            ]
          },
          "next": "F22_05"
        },
        "F22_NOSPEAK": {
          "text": {
            "en": [
              "Nell stays off the microphone. The stub remains in her hand. The correction, if there is one, does not use her brother's name.",
              "She watches the rope instead. A name kept back is still a name she has kept.",
              "Nell's silence is not agreement with the published minute. It is a refusal to put her brother on a microphone that can be switched off.",
              "She keeps the stub where the crowd cannot price it. A name kept back is still a name she has carried to the rope."
            ],
            "ja": [
              "ネルはマイクから離れたまま。半券は手に残る。訂正があるとしても、兄の名は使われない。",
              "代わりに綱を見る。退けた名も、彼女が守った名だ。",
              "ネルの沈黙は、公表の一分への同意ではない。切られるマイクに兄を乗せない、という拒否だ。",
              "半券は、人混みが値を付けられない場所に持つ。退けた名も、彼女が綱まで運んだ名だ。"
            ]
          },
          "next": "F22_05"
        },
        "F22_05": {
          "if": "A21.heldNed",
          "then": "F22_NED",
          "else": "F22_NONED"
        },
        "F22_NED": {
          "cast": [
            "rowan",
            "ned"
          ],
          "text": {
            "en": [
              "Ned is still on the pier with Rowan. He does not reach the window. The spare story does not get told.",
              "Rowan keeps the paper sack in view. A key ring in a bakery sack is not elegant. It is present.",
              "Ned does not reach the window. Without the window he has no stack of cards to hide behind. He stands where Rowan can see his hands.",
              "The bakery sack is inelegant. Inelegance is useful. It tells the volunteers that this is a hold, not a ceremony."
            ],
            "ja": [
              "ネッドはまだローワンとともに桟橋にいる。窓口には届かない。予備の話は語られない。",
              "ローワンは紙袋を見える場所に置く。パン屋の袋に入った鍵束は上品ではない。そこにある。",
              "ネッドは窓口に届かない。窓口がなければ、隠れるカードの束がない。ローワンが手を見られる場所に立つ。",
              "パン屋の袋は上品ではない。上品でないことは使える。手伝いに、これは式典ではなく留め置きだと教える。"
            ]
          },
          "next": "F22_06"
        },
        "F22_NONED": {
          "text": {
            "en": [
              "Ned is already at the edge of the crowd, telling anyone who will listen that old locks collect scratches.",
              "Some people prefer a sentence that leaves the company standing.",
              "Ned's sentence about old locks travels faster than Rowan's notebook. Crowds like sentences that leave a company standing.",
              "Rowan writes the sentence and cannot confiscate a rumor. A man who was allowed to walk is already doing the work the hold would have stopped.",
              "Rowan hears the sentence and cannot stop a crowd from choosing the easier furniture."
            ],
            "ja": [
              "ネッドはすでに人垣の端にいて、聞く者に、古い錠には傷がつくと言う。",
              "会社を立たせたままにする文を好む人もいる。",
              "古い錠についてのネッドの文は、ローワンの手帳より速く伝わる。人混みは、会社を立たせたままにする文を好む。",
              "ローワンはその文を書く。噂は没収できない。歩かされた男は、留め置きが止めたはずの仕事を、もうしている。",
              "ローワンはその文を聞く。人混みが、より楽な家具を選ぶのを止められない。"
            ]
          },
          "next": "F22_06"
        },
        "F22_06": {
          "if": "B21.willSpeak&&A21.heldNed&&D21.feedReady&&D20.heldClip&&D19.matchedHorn&&B21.sawScratch",
          "then": "F22_TA",
          "else": "F22_07"
        },
        "F22_07": {
          "if": "A21.heldNed&&!B21.willSpeak&&C20.showedPencil",
          "then": "F22_TB",
          "else": "F22_08"
        },
        "F22_08": {
          "if": "B21.willSpeak&&D21.feedReady&&D20.heldClip",
          "then": "F22_GOOD",
          "else": "F22_NA"
        },
        "F22_TA": {
          "bg": "cg_bell_true",
          "bgm": "sad",
          "sfx": "bell",
          "text": {
            "en": [
              "They ring the bell at 23:41, because the wall and the carbon and the horn agree.",
              "Pike does not finish his welcome. The sale of the route is postponed by a minute that finally arrived.",
              "At dawn, six years ago, Mara found Eli in the cold store. He did not wake. The town was given a rail instead of a door. Tonight the door has been opened in public.",
              "Nell puts both ticket halves on the bakery table after midnight. Going and returning. Neither used. Both kept.",
              "23:41 is rung because the wall, the carbon, and the horn have agreed in public. Agreement, after six years, sounds almost ordinary. Ordinary is the point.",
              "Pike's welcome does not finish. A sale that needed a clean minute cannot continue on a corrected one. The route waits. Waiting is new.",
              "Mara says the dawn finding once, plainly, because the door has been opened and a rail is no longer enough. She does not decorate it. Nell does not have to stand inside the sentence.",
              "After midnight the bakery table holds both ticket halves. Going and returning. Neither punched by a crossing. Both kept by a sister who would not sell paper to a clean price.",
              "The carbon lies uncovered on the dispatch desk. Uncovered is a kind of signature Mara can live with.",
              "Mara leaves the carbon on the dispatch desk, uncovered."
            ],
            "ja": [
              "壁とカーボンと汽笛が一致するので、二十三時四十一分に鐘を鳴らす。",
              "パイクは歓迎を終えない。航路の売却は、ようやく届いた一分によって延期される。",
              "六年前の夜明け、マラは冷蔵室でイーライを見つけた。彼は目覚めなかった。町には扉ではなく手すりが渡された。今夜、その扉は人前で開かれた。",
              "真夜中のあと、ネルは両方の切符をパン屋の台に置く。行きと帰り。どちらも使われず。どちらも残された。",
              "壁とカーボンと汽笛が人前で一致したので、二十三時四十一分が鳴る。六年後の一致は、ほとんど普通に聞こえる。普通であることが要点だ。",
              "パイクの歓迎は終わらない。きれいな一分を必要とした売却は、訂正された一分の上では続けられない。航路は待つ。待つことは新しい。",
              "マラは夜明けの所見を一度、平たく言う。扉が開かれ、手すりではもう足りないからだ。飾らない。ネルはその文の中に立たなくていい。",
              "真夜中のあと、パン屋の台に両方の切符がある。行きと帰り。どちらも横断にパンチされず。きれいな値段に紙を売らなかった妹が、両方を残した。",
              "カーボンは通信の机に、覆いなしで置かれる。覆いなしは、マラが生きていける署名の一種だ。",
              "マラはカーボンを通信の机に、覆いなしで置く。"
            ]
          },
          "ending": "TRUE_A"
        },
        "F22_TB": {
          "bg": "memorial",
          "bgm": "sad",
          "text": {
            "en": [
              "The log is corrected. Ned is held. Nell does not lend her brother's name to the speakers.",
              "The town hears a dispatcher admit a false minute. It does not hear the wall.",
              "Mara says, once, that the boy was found at dawn in the store, and that the rail was a sentence written afterward. She does not make Nell stand beside that sentence.",
              "The corrected log is public. Ned is held. Nell's refusal keeps her brother's name out of the speakers. The town hears a dispatcher and does not hear a wall.",
              "Mara's one plain sentence about dawn is for the record, not for a microphone pointed at a sister. Some truths can be spoken without being performed.",
              "When the path empties, Nell shows Rowan the scratch. The wall does not need a crowd to remain written. It needed a sister to see it, and a constable who would not describe it in a doorway.",
              "The bell is not rung at 11:47. That is already a different night from the one the company rehearsed.",
              "After the crowd thins, Nell shows Rowan the scratch anyway. Some truths are for the record. Some are for the sister."
            ],
            "ja": [
              "帳簿は訂正される。ネッドは留められる。ネルは兄の名をスピーカーに貸さない。",
              "町は、通信士が偽の一分を認めるのを聞く。壁は聞かない。",
              "マラは一度だけ言う。少年は夜明けに部屋で見つかり、手すりはあとから書かれた文だった。その文の隣に、ネルを立たせない。",
              "訂正された帳簿は公になる。ネッドは留められる。ネルの拒否が、兄の名をスピーカーから外す。町は通信士を聞き、壁は聞かない。",
              "夜明けについてのマラの平たい一文は、記録のためであり、妹に向けたマイクのためではない。演じられずに言える真実がある。",
              "道が空くと、ネルはローワンに傷を見せる。壁は、書かれたままでいるために人混みを必要としない。必要だったのは、それを見る妹と、戸口で説明しなかった巡査だ。",
              "鐘は十一時四十七分には鳴らない。それだけで、会社がリハーサルした夜とは違う夜だ。",
              "人が減ったあと、ネルはそれでもローワンに傷を見せる。記録のための真実がある。妹のための真実がある。"
            ]
          },
          "ending": "TRUE_B"
        },
        "F22_GOOD": {
          "bg": "memorial",
          "bgm": "night",
          "text": {
            "en": [
              "The correction goes out. The horn follows. Nell speaks.",
              "Ned is not held. By morning the ticket window is shut and the nephew is on the far shore.",
              "The minute is public. The man who locked the store is not.",
              "The correction and the horn and Nell's sentences go out together. The minute becomes harder to call grief.",
              "Ned is not on the pier. By morning the ticket window is dark and the nephew is a rumor of the far shore. A public minute has arrived before the man who locked the store has been held.",
              "Mara does not pretend the night is finished. She names the early leaving. She leaves the rest of the names for a day that is not trying to sell a route.",
              "Nell keeps both halves. A corrected minute does not put a punched hole in paper that was never boarded.",
              "Mara names the early leaving. She does not finish every name the night contains. A public minute can arrive before every door is answered."
            ],
            "ja": [
              "訂正が出る。汽笛が続く。ネルが話す。",
              "ネッドは留められない。朝までに切符窓口は閉まり、甥は向こう岸にいる。",
              "一分は公になる。部屋に鍵をかけた男は、公にならない。",
              "訂正と汽笛とネルの文が、一緒に出る。一分は、悲しみと呼びにくくなる。",
              "ネッドは桟橋にいない。朝までに切符窓口は暗く、甥は向こう岸の噂になる。部屋に鍵をかけた男が留められる前に、公の一分が届いた。",
              "マラは、夜が終わったふりをしない。早い出港を名指す。残りの名は、航路を売ろうとしていない日に残す。",
              "ネルは両方の半分を残す。訂正された一分は、乗られなかった紙に穴を開けない。",
              "マラは早い出港を名指す。夜が含む名を、すべて終えはしない。公の一分は、すべての扉が答えられる前に届くことがある。"
            ]
          },
          "ending": "GOOD"
        },
        "F22_NA": {
          "bg": "memorial",
          "bgm": "night",
          "text": {
            "en": [
              "Mara has read a correction. The rest of the night does not arrive to support it.",
              "The town hears one woman contradict a book. By the next tide the company has called it grief and fatigue.",
              "The bell still rings. The published minute loses a little of its certainty and keeps its place.",
              "One correction, unsupported, becomes a story about a tired reader by the next tide. The company does not need to shout. It only needs to wait for the crowd to prefer furniture.",
              "The bell rings. The published minute keeps its place with a little less certainty. A little less is not a correction the town can keep.",
              "Nell still has the stub. A ticket in a sister's hand is not yet a public object. Tonight that is both a failure and a remaining fact.",
              "Nell keeps the stub. A ticket in a hand is not yet a town."
            ],
            "ja": [
              "マラは訂正を読んだ。夜の残りは、それを支えに来ない。",
              "町は、一人の女が帳簿に逆らうのを聞く。次の潮までに、会社はそれを悲しみと疲れと呼ぶ。",
              "鐘はまだ鳴る。公表の一分は、確かさを少し失い、場所は保つ。",
              "支えのない訂正は、次の潮までに、疲れた読み手の話になる。会社は叫ぶ必要がない。人混みが家具を好むのを待てばいい。",
              "鐘が鳴る。公表の一分は、確かさを少し失って場所を保つ。少し失うことは、町が保てる訂正ではない。",
              "ネルにはまだ半券がある。妹の手の切符は、まだ公の物ではない。今夜、それは失敗であり、残った事実でもある。",
              "ネルは半券を残す。手の中の切符は、まだ町ではない。"
            ]
          },
          "ending": "NORMAL_A"
        },
        "F22_10": {
          "if": "C20.showedPencil",
          "then": "F22_NA",
          "else": "F22_NB"
        },
        "F22_NB": {
          "bg": "cg_bell",
          "bgm": "night",
          "sfx": "bell",
          "text": {
            "en": [
              "The bell rings at 11:47.",
              "Pike thanks the town for its dignity. The route will be sold in the morning.",
              "Nell keeps the stub. Mara keeps the carbon, or the memory of it. Cass keeps whatever silence the booth allowed.",
              "The published minute stands. Six minutes remain unspent.",
              "11:47 rings cleanly. The town has practiced this minute until it can be rung without looking at a wall.",
              "Pike thanks dignity. Dignity is the word that lets a sale happen in the morning. The Star waits, dark and ready.",
              "Nell keeps the stub. Mara keeps what she kept. Cass keeps the silence the booth allowed or required. The cold store stays a dark door.",
              "Six minutes remain unspent. The published minute stands because the night did not assemble enough pieces in public to move it.",
              "The cold store stays a dark door. The town goes home with the minute it practiced."
            ],
            "ja": [
              "鐘は十一時四十七分に鳴る。",
              "パイクは、町の品位に礼を言う。航路は朝に売られる。",
              "ネルは半券を残す。マラはカーボンか、その記憶を残す。キャスは、ブースが許した沈黙を残す。",
              "公表の一分は立つ。六分は、使われないまま残る。",
              "十一時四十七分がきれいに鳴る。町はこの一分を、壁を見ずに鳴らせるまで練習してきた。",
              "パイクは品位に礼を言う。品位は、朝に売却を起こさせる語だ。スターは暗く、用意ができて待っている。",
              "ネルは半券を残す。マラは残したものを残す。キャスは、ブースが許したか要求した沈黙を残す。冷蔵室は暗い扉のまま。",
              "六分は使われないまま残る。公表の一分が立つのは、夜がそれを動かすだけの欠片を、人前に集めなかったからだ。",
              "冷蔵室は暗い扉のまま。町は、練習してきた一分を持って帰る。"
            ]
          },
          "ending": "NORMAL_B"
        }
      }
    },
    "P00": {
      "id": "P00",
      "protagonist": "P",
      "hour": 0,
      "title": {
        "en": "Six minutes",
        "ja": "六分"
      },
      "summary": {
        "en": "A horn sounds too early. Six years later, the same night begins again.",
        "ja": "早すぎる汽笛が鳴る。六年後、同じ夜がもう一度始まる。"
      },
      "start": "P00_01",
      "nodes": {
        "P00_01": {
          "bg": "pier_night",
          "bgm": "night",
          "sfx": "horn",
          "place": {
            "en": "Working pier · six years ago",
            "ja": "作業桟橋・六年前"
          },
          "text": {
            "en": [
              "The horn sounds at 23:41.",
              "It should not. The board on the ticket window still says 11:47. Someone has chalked the number carefully, as if neatness could hold a boat.",
              "The wind advisory died at 23:20. The water is only ordinary black. A boat that meant to keep the published minute would still be tied.",
              "Lines come off the bollards anyway. The [[Marrow Star]] eases out with her deck lights low. No announcement. No late whistle for stragglers.",
              "A crate sits where the manifest board does not look. No company mark. The lashings are new. The boy on the pier sees that before he sees the boat move.",
              "He has a ticket in his hand. He does not board. He is looking at the crate the way a person looks at a sentence that has been left out of a book.",
              "Someone speaks to him. The words do not carry over the water. The cold-store door opens, then shuts. The padlock is not new yet. It does not need to be.",
              "The pier lamps make small yellow rooms on the boards. Beyond those rooms the water keeps its own counsel.",
              "Eli counts the crate lashings once, then again. He is nineteen and already tired of being told that a clean board is the same thing as a clean night.",
              "Ned's voice, if it is Ned, is low and practical. The kind of voice that calls a locked door a delay, not a decision.",
              "The ferry answers the point with one short note and keeps going. On the pier the bell rope is still coiled. Nobody rings anything."
            ],
            "ja": [
              "汽笛が、二十三時四十一分に鳴る。",
              "鳴ってはいけない。切符窓口の掲示は、まだ十一時四十七分のままだ。誰かが丁寧に数字を書いてある。丁寧さが、船を止められるみたいに。",
              "強風注意は二十三時二十分に消えた。水は、ただの黒い水だ。公表の一分を守るつもりの船なら、まだ舫われている。",
              "それでも舫い綱はビットから外れる。[[Marrow Star]]は甲板の灯を落としたまま、桟橋を離れる。案内はない。遅れた客を呼ぶ汽笛もない。",
              "積荷の掲示が見ない場所に、木箱がある。会社の印はない。縛りは新しい。桟橋の少年は、船が動くより先に、それを見る。",
              "手に切符がある。乗らない。本から抜けた一文を見るように、木箱を見ている。",
              "誰かが少年に話しかける。言葉は水面を越えない。冷蔵室の扉が開き、閉まる。南京錠は、まだ新しくない。新しくする必要が、まだない。",
              "桟橋の灯が、板の上に小さな黄色い部屋を作る。その部屋の外で、水は自分の判断を保っている。",
              "イーライは箱の縛りを一度数え、もう一度数える。十九歳で、きれいな掲示ときれいな夜が同じものだと言われるのに、もう疲れている。",
              "ネッドの声なら、低くて実務的だ。鍵のかかった扉を、決定ではなく遅れと呼ぶ種類の声だ。",
              "船は岬に短い一音で答え、進み続ける。桟橋の鐘の綱は、まだ巻かれたままだ。誰も何も鳴らさない。"
            ]
          },
          "next": "P00_02"
        },
        "P00_02": {
          "bg": "dispatch",
          "sfx": "phone",
          "text": {
            "en": [
              "In the dispatch room, a pencil writes 23:41.",
              "The hand that holds it has written this hour for nineteen years. The pencil does not hesitate. The boat left when the boat left.",
              "The passenger line is still open. The pencil has not yet been asked to invent a boarding.",
              "A telephone rings. The pencil stops.",
              "The voice on the line is calm. It wants the public minute. It wants a name aboard. It says the boy walked on. The window is fogged. The dispatcher cannot check the pier from the chair.",
              "Ink goes over the pencil. The book now says 23:47. The ink is darker than the night requires.",
              "A name is added to the passenger line. WARD, ELI. ABOARD.",
              "Mara Quinn blots the page once. She does not look at the pier. The window is fogged. That is the reason she gives herself. It is a good reason. It is not the only one.",
              "The tide clock ticks as if time were a harbor rule and not a favor.",
              "Mara knows Harlan's cadence. She has heard it on weather nights and on nights when a crate was late and the published minute was early only on paper.",
              "She writes the name because a blank passenger line would start a search before dawn. She tells herself a search is kindness. The pencil, still visible under the ink if the lamp is tilted, does not agree.",
              "She puts the carbon aside. Carbon keeps what the top sheet is willing to show, and what it is not."
            ],
            "ja": [
              "通信室で、鉛筆が二十三時四十一分と書く。",
              "その手は、十九年この時刻を書いてきた。鉛筆は迷わない。船は、出た時刻に出た。",
              "乗客の行は、まだ開いている。鉛筆はまだ、乗船を作れとは言われていない。",
              "電話が鳴る。鉛筆が止まる。",
              "回線の声は落ち着いている。公表の一分を欲しがる。名簿に名を欲しがる。少年は乗った、と言う。窓は曇っている。通信士は椅子から桟橋を確かめられない。",
              "鉛筆の上を、インクが渡る。帳簿は、二十三時四十七分になる。インクは、夜が必要とするより濃い。",
              "乗客の行に、名前が足される。ウォード、イーライ。乗船。",
              "マラ・クインは頁を一度押さえる。桟橋を見ない。窓が曇っている。自分にそう説明する。いい理由だ。理由は、それだけではない。",
              "潮時計が刻む。時間が港の規則であって、好意ではないかのように。",
              "マラはハーランの話し方を知っている。天候の夜にも、箱が遅れ、公表の一分が紙の上だけで早かった夜にも、聞いた。",
              "乗客の行が空いていれば、夜明け前に捜索が始まる。だから名を書く。捜索は親切だ、と自分に言う。灯を傾ければインクの下に残る鉛筆は、同意しない。",
              "カーボンを脇へ置く。カーボンは、表の紙が見せるつもりのものと、見せないつもりのものを、両方残す。"
            ]
          },
          "next": "P00_03"
        },
        "P00_03": {
          "bg": "black",
          "bgm": "sad",
          "text": {
            "en": [
              "At dawn a jacket is found on the rail.",
              "The town is told the boy went over in the dark. The finding is typed. Sgt. Pell's hand is neat on the signature line. No witness signs beneath it.",
              "The [[cold store]] is washed. The water from the washing runs between the boards and into the harbor, and no one writes that down.",
              "The sister keeps the unused return half of a ticket she bought. The going half is not in the house. She is told it went with him.",
              "Six years pass. The route is sold. A memorial bell is ordered for 11:47.",
              "The far shore reports no boy. The company reports a completed sailing. Between those two reports the town chooses the one that can be posted.",
              "Pell does not walk the cold store. The finding does not mention a door. A rail is easier to photograph.",
              "Nell is fifteen when she learns that a return half can outlive the person it was meant to bring home.",
              "On November 14, four people begin the same evening without knowing they are holding different pieces of the same six minutes."
            ],
            "ja": [
              "夜明けに、手すりで上着が見つかる。",
              "町は、少年が暗がりで落ちたと言われる。所見はタイプされる。署名の行に、ペル巡査部長の字はきれいだ。その下に署名する目撃者はいない。",
              "[[cold store]]は洗われる。洗い水は板の隙間から港へ落ちる。それを書く者はいない。",
              "妹は、自分で買った切符の、使われなかった帰り半分を残す。行きの半分は家にない。彼と一緒に行った、と言われる。",
              "六年が過ぎる。航路は売られる。慰霊の鐘が、十一時四十七分に注文される。",
              "向こう岸は、少年はいないと報告する。会社は、便は完了したと報告する。二つの報告のあいだで、町は掲示できるほうを選ぶ。",
              "ペルは冷蔵室を歩かない。所見は扉に触れない。手すりのほうが写真にしやすい。",
              "帰り半分が、家へ連れて帰るはずだった人より長く残ると、ネルが知るのは十五のときだ。",
              "十一月十四日、四人は同じ夕方を始める。同じ六分の、違う欠片を持っているとは知らずに。"
            ]
          },
          "next": "P00_04"
        },
        "P00_04": {
          "bg": "office",
          "bgm": "calm",
          "place": {
            "en": "Harbor office · 18:00",
            "ja": "港事務所・十八時"
          },
          "cast": [
            "rowan"
          ],
          "text": {
            "en": [
              "Rowan Hale lays the memorial order on the desk. Keep the pier quiet. Keep the Pike family visible and unbothered.",
              "The paper is one page. He reads it twice. The second reading is where a missing sentence usually shows itself. Tonight there is no missing sentence. There is a request wearing the coat of an instruction.",
              "The old Ward file is in the drawer. He does not open it yet. One thing at a time is not caution. It is how he keeps a night from becoming a story too early.",
              "The harbor office smells of damp wool and carbon paper. Rowan's notebook is new enough that the first page still has no harbor on it.",
              "He copies the memorial hour and the places he is meant to be seen. Being seen is part of the order. He writes that too, in smaller letters.",
              "Outside, the first memorial rope is already going up. New fiber on old posts. The town likes a ceremony that can be finished before questions arrive."
            ],
            "ja": [
              "ローワン・ヘイルは、慰霊の指示書を机に置く。桟橋を静かに。パイク家を人目につかせ、煩わせない。",
              "紙は一枚だ。二度読む。抜けている一文は、たいてい二度目に姿を見せる。今夜、抜けた文はない。指示の上着を着た依頼がある。",
              "古いウォードの一件は引き出しにある。まだ開けない。一度に一つ、は用心ではない。夜が早すぎる物語になるのを、彼が止めるやり方だ。",
              "港事務所は濡れた毛とカーボン紙の匂いがする。ローワンの手帳は新しく、最初の頁にはまだ港がない。",
              "慰霊の時刻と、見えていろと言われた場所を写す。見えることも指示の一部だ。それも、小さい字で書く。",
              "外では、最初の慰霊の綱がもう上がっている。古い杭に、新しい繊維。町は、質問が着く前に終えられる式を好む。"
            ]
          },
          "next": "P00_05"
        },
        "P00_05": {
          "bg": "bakery",
          "cast": [
            "nell"
          ],
          "place": {
            "en": "Bell & Salt · 18:00",
            "ja": "ベル＆ソルト・十八時"
          },
          "text": {
            "en": [
              "Nell Ward slits a donated book for wrapping paper. The library sends unsold books in flour sacks. Fish needs paper. Grief does not get a quieter hour.",
              "A stub falls out.",
              "[[sailing 1147]]. The number is printed. The punch is clean. No hole.",
              "She knows the return half in her drawer. She has kept it for six years. She has never held the going half. Until the book opened.",
              "The flour sack leaves a pale print on the counter. Nell brushes it away and does not brush the stub away with it.",
              "Ivy asks if the library has started sending rubbish. Nell says yes, because yes is shorter than the truth and the rolls are burning at the edges of her attention.",
              "She puts the stub in the pocket of her apron and keeps serving. The customer asks for brown bread. She hears the request. She also hears the absence of a hole."
            ],
            "ja": [
              "ネル・ウォードは、寄付の本を包装紙にするために切る。図書館は売れ残りを粉袋でよこす。魚には紙が要る。喪に、もっと静かな時間は来ない。",
              "半券が落ちる。",
              "[[sailing 1147]]。番号は印刷されている。パンチはきれいだ。穴がない。",
              "引き出しの帰り半分を知っている。六年、持っていた。行きの半分は、持ったことがない。本が開くまで。",
              "粉袋がカウンターに白い跡を残す。ネルは払い、半券は一緒に払わない。",
              "アイビーが、図書館はごみを送り始めたのかと聞く。ネルははいと言う。はいのほうが真実より短く、ロールが注意の端で焦げかけているからだ。",
              "エプロンのポケットに入れ、接客を続ける。客は黒パンを頼む。頼みは聞こえる。穴がないことも、聞こえる。"
            ]
          },
          "next": "P00_06"
        },
        "P00_06": {
          "bg": "dispatch",
          "cast": [
            "mara"
          ],
          "place": {
            "en": "Dispatch room · 18:00",
            "ja": "通信室・十八時"
          },
          "text": {
            "en": [
              "Mara Quinn is asked to read the log aloud at the memorial.",
              "The request arrives as courtesy. Courtesy, in this town, is how an order learns to sit down.",
              "The book is on the shelf. The public line is clean enough to read in a crowd. The carbon is in the drawer she has not opened in six years.",
              "The dispatch room has been half a museum for six years. The instruments still work. The silence around them is newer.",
              "Mara sets two cups out of habit, then puts one back. Pike will not stay for tea. He never stayed for the part that came after the writing.",
              "The tide clock above it is never six minutes wrong. Mara looks at the clock, then at the drawer, and does not touch either."
            ],
            "ja": [
              "マラ・クインは、慰霊で帳簿を読み上げるよう頼まれる。",
              "頼みは、礼儀として届く。この町で礼儀とは、命令が座り方を覚えるやり方だ。",
              "帳簿は棚にある。公表の行は、人混みで読むには十分きれいだ。カーボンは、六年開けていない引き出しにある。",
              "通信室は六年、半分は博物館だ。器具はまだ動く。そのまわりの沈黙のほうが新しい。",
              "マラは習慣でカップを二つ出し、一つ戻す。パイクは茶のために残らない。書いたあとに来る部分のために残ったことは、一度もない。",
              "その上の潮時計は、六分狂ったことがない。マラは時計を見て、引き出しを見て、どちらにも触れない。"
            ]
          },
          "next": "P00_07"
        },
        "P00_07": {
          "bg": "booth",
          "cast": [
            "cass"
          ],
          "place": {
            "en": "Marrow FM · 18:00",
            "ja": "マロウFM・十八時"
          },
          "text": {
            "en": [
              "Cass Renner finds a drive in the station mailbox. No note. One file.",
              "June Adler has written on a slip: FOUND IN BOX. DO NOT AIR. June writes like an engineer. She does not write like a person asking for a favor.",
              "Harbor sound. A horn. Six minutes later, a splash.",
              "The splash is not at 11:47. Cass plays the horn twice, not because she doubts her ears, but because a memorial week is full of people who want a sound to mean something convenient.",
              "The booth glass holds her reflection and the pier lights behind it. Cass turns the headphones until the horn sits in the center of her hearing.",
              "June does not explain where the box came from. Cass does not ask yet. A source that arrives unsigned is still a source if the sound is real.",
              "She writes the order of the sounds before she writes any meaning. Meaning can wait. Order cannot."
            ],
            "ja": [
              "キャス・レナーは、局の郵便受けにドライブを見つける。メモはない。ファイルが一つ。",
              "ジューン・アドラーの紙がある。箱で発見。流すな。ジューンは技師の書き方をする。頼みごとの書き方はしない。",
              "港の音。汽笛。六分後、水音。",
              "水音は、十一時四十七分ではない。キャスは汽笛を二度聞く。耳を疑うからではない。慰霊の週には、都合のいい意味を音に着せたい人が多い。",
              "ブースの硝子に、自分の影と、その後ろの桟橋の灯が残る。キャスはヘッドホンを回し、汽笛を聴覚の中央に置く。",
              "ジューンは箱の出所を説明しない。キャスはまだ聞かない。署名なしで届いた出所も、音が本物なら出所だ。",
              "意味を書く前に、音の順を書く。意味は待てる。順は待てない。"
            ]
          },
          "next": "P00_END"
        },
        "P00_END": {
          "text": {
            "en": [
              "18:06. The town clock and the ferry clock do not agree. They have not agreed for six years.",
              "On the pier the rope is new. In four rooms, four people have already touched a piece of the old night.",
              "None of them has the whole six minutes. Each of them has something that will not fit the published hour.",
              "The evening starts."
            ],
            "ja": [
              "十八時六分。町の時計と船の時計は合わない。六年、合っていない。",
              "桟橋の綱は新しい。四つの部屋で、四人はすでに、古い夜の欠片に触れている。",
              "誰も六分の全部は持っていない。それぞれが、公表の時間に収まらないものを持っている。",
              "夕方が始まる。"
            ]
          },
          "end": true
        }
      }
    }
  },
  "tips": {
    "Marrow Star": {
      "en": "The evening ferry. Six years ago its last crossing was logged as sailing 1147, leaving at 11:47.",
      "ja": "夜の連絡船。六年前、最後の横断は便名1147、十一時四十七分発として記録された。"
    },
    "sailing 1147": {
      "en": "The published number of the 11:47 crossing on November 14, six years ago.",
      "ja": "六年前の十一月十四日、十一時四十七分の便に付けられた公式の番号。"
    },
    "Bell & Salt": {
      "en": "The bakery on Harbor Street. Nell Ward works the night counter.",
      "ja": "ハーバー通りのパン屋。ネル・ウォードが夜のカウンターに立つ。"
    },
    "Pike Line": {
      "en": "The ferry company. Harlan Pike is selling the route after tonight's memorial.",
      "ja": "連絡船の会社。今夜の慰霊のあと、ハーラン・パイクが航路を売る。"
    },
    "cold store": {
      "en": "A padlocked room on the working pier. It has stayed shut since the week after Eli Ward disappeared.",
      "ja": "作業桟橋の、南京錠の下りた部屋。イーライ・ウォードが消えた翌週から、閉じたままになっている。"
    },
    "Night Signal": {
      "en": "The late program on Marrow FM. Cass Renner hosts it.",
      "ja": "マロウFMの夜の番組。キャス・レナーが進行する。"
    },
    "dispatch log": {
      "en": "The harbor book that records when a ferry leaves and who is listed aboard.",
      "ja": "船が何時に出て、誰が乗ったかを書く港の帳簿。"
    },
    "return half": {
      "en": "The unused half of Eli Ward's ticket. Nell has kept it for six years.",
      "ja": "イーライ・ウォードの切符の、使われなかった帰り半分。ネルが六年持っている。"
    },
    "memorial order": {
      "en": "Tonight's instruction from the harbor office: keep the pier orderly and do not reopen the Ward finding.",
      "ja": "今夜の港事務所の指示。桟橋を静かに保ち、ウォードの件を蒸し返さないこと。"
    }
  }
};
