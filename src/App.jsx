import { useState } from "react"

const devotionalData = {
  "సోమవారం": [
    {
      title: "శివ భజనలు",
      link: "https://youtu.be/-pytPFbaZG0?si=kUT6A5JsrHxL3BeZ"
    },
    {
      title: "లింగాష్టకం",
      link: "https://www.youtube.com/watch?v=Qdluuj-hRNM"
    }
  ],

  "మంగళవారం": [
    {
      title: "హనుమాన్ చాలీసా",
      link: "https://www.youtube.com/watch?v=AETFvQonfV8"
    }
  ],

  "బుధవారం": [
    {
      title: "గణేశ పాటలు",
      link: "https://www.youtube.com/watch?v=6qJwNs37V9M"
    }
  ],

  "గురువారం": [
    {
      title: "సాయి బాబా పాటలు",
      link: "https://www.youtube.com/watch?v=R0s4nL6qS3Q"
    }
  ],

  "శుక్రవారం": [
    {
      title: "లక్ష్మీ దేవి పాటలు",
      link: "https://www.youtube.com/watch?v=It2k9wVY4mE"
    }
  ],

  "శనివారం": [
    {
      title: "అయ్యప్ప స్వామి పాటలు",
      link: "https://www.youtube.com/watch?v=0F5nJrM8G8I"
    }
  ],

  "ఆదివారం": [
    {
      title: "సూర్య భగవాన్ పాటలు",
      link: "https://www.youtube.com/watch?v=8ZK_S-46KwE"
    }
  ]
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

      {/* Days Screen */}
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

        /* Videos Screen */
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

          <div className="space-y-5">

            {devotionalData[selectedDay].map((video, index) => (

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