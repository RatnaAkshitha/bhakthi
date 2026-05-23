import { useState } from "react"

const devotionalData = {

  "సోమవారం": {
    playlist: "https://youtube.com/playlist?list=PLWy_-Y2NqVz8yWrHmNc0pedkY3JRBLsuQ&si=W7z9KF762mBnutma",

    songs: [
      {
        title: "ఆదిత్య హృదయం",
        link: "https://youtu.be/tVD-le4uYbw?si=Bm1HVkxDTVht85du"
      },
      {
        title: "శివ చాలీసా",
        link: "https://youtu.be/wRpwIbb76FA?si=bkhJpXRq_E6L0Dlv"
      },
      {
        title: "లింగాష్టకం",
        link: "https://youtu.be/2mD6AMM2jmI?si=p_o_yp-0ByJ09Yzo"
      },
      {
        title: "కాలభైరవ అష్టకం",
        link: "https://youtu.be/1Zq-4bmh798?si=bPHt3y-V7Z6htTkk"
      }
    ]
  },

  "మంగళవారం": {
    playlist: "https://youtube.com/playlist?list=PLWy_-Y2NqVz_F0-A1X2ww_kVXJ3JHdXN4&si=uJjtk8WjYWeRwU0j",

    songs: [
      {
        title: "ఆదిత్య హృదయం",
        link: "https://youtu.be/tVD-le4uYbw?si=Bm1HVkxDTVht85du"
      },
      {
        title: "శ్రీ అర్గళా స్తోత్రం",
        link: "https://youtu.be/3oLgi7NJQOw?si=rM7GTAf_HtjHRwE2"
      },
      {
        title: "శ్రీ దుర్గా ఆపదుద్ధార స్తోత్రమ్",
        link: "https://youtu.be/N2zcAcpyYPA?si=mep0KCpyA13yhjRQ"
      },
      {
        title: "హనుమాన్ చాలీసా",
        link: "https://youtu.be/jqXebkYuAQc?si=_nA5eXPb_Rw3ug6H"
      },
      {
        title: "దుర్గా సప్తశ్లోకి",
        link: "https://youtu.be/So9k_LIxoLI?si=mdEoe77zlIy6j8Od"
      }
    ]
  },

  "బుధవారం": {
    playlist: "https://youtube.com/playlist?list=PLWy_-Y2NqVz-0EfaQu-5R7mvc7SkYBOe3&si=9ZcaXj2BkWwRMPrN",

    songs: [
      {
        title: "ఆదిత్య హృదయం",
        link: "https://youtu.be/tVD-le4uYbw?si=Bm1HVkxDTVht85du"
      },
      {
        title: "శ్రీ గణేశ చాలీసా",
        link: "https://youtu.be/mULxjiwbu5s?si=KrRMJ8EAzcG4UlW1"
      },
      {
        title: "విష్ణు సహస్రనామం",
        link: "https://youtu.be/HeE_6Bpn39Y?si=OA368hA140MAVfna"
      }
    ]
  },

  "గురువారం": {
    playlist: "https://youtube.com/playlist?list=PLWy_-Y2NqVz-m3L30kCvWIhj7TqC4ihjx&si=QrQv5N9PuLiFBlBB",

    songs: [
      {
        title: "ఆదిత్య హృదయం",
        link: "https://youtu.be/tVD-le4uYbw?si=Bm1HVkxDTVht85du"
      },
      {
        title: "దక్షిణామూర్తి స్తోత్రం",
        link: "https://youtu.be/cwyeiAVyJGk?si=6ifQAhyBmgJp_07_"
      },
      {
        title: "లక్ష్మీ చాలీసా",
        link: "https://youtu.be/ZRzSwuxCUbA?si=im1qaoMhwyOwWwnl"
      }
    ]
  },

  "శుక్రవారం": {
    playlist: "https://youtube.com/playlist?list=PLWy_-Y2NqVz-6Z5WOkz6w3Y8XNvbHhDqX&si=2QcKW-Gi1kXWyiU7",

    songs: [
      {
        title: "ఆదిత్య హృదయం",
        link: "https://youtu.be/tVD-le4uYbw?si=Bm1HVkxDTVht85du"
      },
      {
        title: "శ్రీ లలితా సహస్రనామ స్తోత్రం",
        link: "https://youtu.be/agzj-co-Epc?si=J2KcjUk6ASn6cZok"
      },
      {
        title: "శ్రీ సూత్కం స్తోత్రం",
        link: "https://youtu.be/FAdfomgzMUw?si=rF0gAt4fkXDfHILW"
      },
      {
        title: "లక్ష్మీ చాలీసా",
        link: "https://youtu.be/ZRzSwuxCUbA?si=im1qaoMhwyOwWwnl"
      }
    ]
  },

  "శనివారం": {
    playlist: "https://youtube.com/playlist?list=PLWy_-Y2NqVz_zIpZedyOh8SvoimqiFly3&si=5e5RvQpzpv2qOv-9",

    songs: [
      {
        title: "ఆదిత్య హృదయం",
        link: "https://youtu.be/tVD-le4uYbw?si=Bm1HVkxDTVht85du"
      },
      {
        title: "శ్రీ లక్ష్మీ నృసింహ॥",
        link: "https://youtu.be/QV2woisDPBM?si=59yJMM_JHLWwsYM_"
      },
      {
        title: "విష్ణు సహస్రనామం",
        link: "https://youtu.be/HeE_6Bpn39Y?si=xIPNCXSi7PhMg2BJ"
      },
      {
        title: "గోవింద నామాలు",
        link: "https://youtu.be/S0MCeBnxVgc?si=nnfgubFuxiS0dBg7"
      }
    ]
  },

  "ఆదివారం": {
    playlist: "https://youtube.com/playlist?list=PLWy_-Y2NqVz_0bDKQIUm5l-hGDXlF5bIX&si=Uh44AzeD_OSX6SVL",

    songs: [
      {
        title: "ఆదిత్య హృదయం",
        link: "https://youtu.be/tVD-le4uYbw?si=Bm1HVkxDTVht85du"
      },
      {
        title: "శ్రీ సూర్యాష్టకం",
        link: "https://youtu.be/6Tes5NtN8pw?si=lMH4vb9HQf7heit2"
      }
    ]
  }

}

function App() {

  const [selectedDay, setSelectedDay] = useState(null)

  const days = Object.keys(devotionalData)

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-orange-50 p-6">

      {/* Header */}
      <div className="text-center mb-10">

        <div className="text-6xl mb-4 animate-bounce">
          🔔
        </div>

        <h1 className="text-5xl font-bold text-orange-700 mb-3">
          భక్తి వీడియోలు
        </h1>

        <p className="text-gray-700 text-lg">
          రోజువారీ భక్తి పాటలు
        </p>

      </div>

      {!selectedDay ? (

        <div className="grid grid-cols-2 gap-5">

          {days.map((day) => (

            <div
              key={day}
              onClick={() => setSelectedDay(day)}
              className="
                bg-white
                rounded-3xl
                shadow-lg
                p-6
                text-center
                cursor-pointer
                hover:scale-105
                transition
                duration-300
                border border-pink-100
              "
            >

              <div className="text-4xl mb-3">
                🪔
              </div>

              <h2 className="text-2xl font-bold text-orange-700">
                {day}
              </h2>

            </div>

          ))}

        </div>

      ) : (

        <div>

          <button
            onClick={() => setSelectedDay(null)}
            className="
              mb-6
              bg-orange-200
              px-5
              py-3
              rounded-2xl
              text-lg
              font-semibold
            "
          >
            ← వెనక్కి
          </button>

          <h2 className="text-4xl font-bold text-center text-orange-700 mb-8">
            {selectedDay}
          </h2>

          <div className="flex justify-center mb-8">

            <a
              href={devotionalData[selectedDay].playlist}
              target="_blank"
              rel="noreferrer"
              className="
                bg-gradient-to-r
                from-orange-500
                to-red-500
                text-white
                px-8
                py-5
                rounded-3xl
                text-2xl
                font-bold
                shadow-xl
                hover:scale-105
                transition
                duration-300
              "
            >
              🔔 అన్ని పాటలు వినండి
            </a>

          </div>

          <div className="space-y-5">

            {devotionalData[selectedDay].songs.map((video, index) => (

              <div
                key={index}
                className="
                  bg-white
                  rounded-3xl
                  shadow-lg
                  p-5
                  flex
                  justify-between
                  items-center
                "
              >

                <div>

                  <div className="text-3xl mb-2">
                    🎵
                  </div>

                  <h3 className="text-2xl font-bold text-gray-800">
                    {video.title}
                  </h3>

                </div>

                <a
                  href={video.link}
                  target="_blank"
                  rel="noreferrer"
                  className="
                    bg-red-500
                    text-white
                    px-5
                    py-3
                    rounded-2xl
                    text-lg
                    font-bold
                  "
                >
                  చూడండి
                </a>

              </div>

            ))}

          </div>

        </div>

      )}

    </div>
  )
}

export default App