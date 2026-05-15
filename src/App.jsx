import { useState, useEffect } from 'react'
import wave from './assets/images/wave.png'
import bg from './assets/images/wave2.png'
import './App.css'

function App() {

  const [openMenu, setOpenMenu] = useState(false)

  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  })
  const [scrollOpacity, setScrollOpacity] = useState(1)

  useEffect(() => {

    const handleMouseMove = (e) => {

      const x =
        (e.clientX / window.innerWidth - 0.5) * 30

      const y =
        (e.clientY / window.innerHeight - 0.5) * 30

      setMousePosition({ x, y })
    }

    window.addEventListener(
      'mousemove',
      handleMouseMove
    )

    const handleScroll = () => {

  const projectsSection =
    document.getElementById('webdesign')

  if (!projectsSection) return

  const triggerPoint =
    projectsSection.offsetTop - 200

  const currentScroll =
    window.scrollY

  let opacity = 1

  if (currentScroll > 0) {

    opacity =
      1 - currentScroll / triggerPoint
  }

  opacity = Math.max(opacity, 0)

  setScrollOpacity(opacity)
}

window.addEventListener(
  'scroll',
  handleScroll
)

    return () => {

  window.removeEventListener(
    'mousemove',
    handleMouseMove
  )

  window.removeEventListener(
    'scroll',
    handleScroll
  )
}

  }, [])

      const scrollToWebDesign = () => {

      const section =
        document.getElementById('webdesign')

      if (!section) return

      const targetPosition =
        section.offsetTop

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      })

  setOpenMenu(false)
}

  return (
    <>
      <header
        className="header"
        style={{
        opacity: scrollOpacity,
        transition: 'opacity 0.2s linear',
              }}
      >

        <nav className="nav">

          <div
            className="project-wrap"
            onClick={() =>
              setOpenMenu(!openMenu)
            }
          >

            <a href="#">Projects</a>

            {openMenu && (

              <div className="project-menu">

              <div
                className="menu-item"
                onClick={scrollToWebDesign}
              >

                  <div>
                    <h3>Web Design</h3>

                    <p>
                      웹 디자인 & UI/UX 작업
                    </p>
                  </div>

                  <span>→</span>

                </div>

                <div className="menu-item">

                  <div>
                    <h3>Motion</h3>

                    <p>
                      영상 편집 & 모션 그래픽
                    </p>
                  </div>

                  <span>→</span>

                </div>

                <div className="menu-item">

                  <div>
                    <h3>Publishing</h3>

                    <p>
                      웹 퍼블리싱 & 홈페이지 제작
                    </p>
                  </div>

                  <span>→</span>

                </div>

              </div>

            )}

          </div>

          <a href="#">Profile</a>
          <a href="#">Contact</a>

        </nav>

      </header>

      <main className="main">

        <div className="bg-left"></div>
        <div className="bg-right"></div>

        <img
          src={wave}
          alt=""
          className="wave"

          style={{
            transform: `
              translateY(-50%)
              translate(
            ${mousePosition.x}px,
            ${mousePosition.y}px
            )
          `
}}
        />

        <div className="content">

          <h2 className="title">
            SANG A
          </h2>

          <div className="line"></div>

          <p className="sub">
            Creative Web Portfolio
            <br />
            Music & Visual
          </p>

          <button className="btn">
            Explore →
          </button>

        </div>

      </main>

      <section
  className="projects"
  id="webdesign"

  style={{
    backgroundImage: `url(${bg})`,
    backgroundPosition: 'center 30%',
    backgroundSize: '100%',
    backgroundRepeat: 'no-repeat',
  }}
>

  <div className="projects-inner">

    {/* 왼쪽 비주얼 */}

    <div className="project-visual">

      <div className="card-stack">

        <div className="card back"></div>

        <div className="card middle"></div>

        <div className="card front"></div>

      </div>

      <button className="slide-btn">
        →
      </button>

    </div>

    {/* 오른쪽 정보 */}

    <div className="project-info">

      <div className="small-title">

      <span className="title-number">
        01
      </span>

      <span className="title-text">
        Web Design
      </span>

</div>

      <p className="mini-desc">

        제품의 특징과 분위기를
        효과적으로 전달할 수 있도록 <br />
        레이아웃과 시각적 흐름을
        중심으로 디자인했습니다.

      </p>

      <div className="project-content">

        <span className="project-number">
          01
        </span>

        <h2 className="project-title">
          Personal Portfolio
          <br />
          Website
        </h2>

        <div className="project-tags">

          <span>WEB DESIGN</span>
          <span>UI/UX</span>
          <span>PERSONAL</span>

        </div>

        <p className="project-desc">

          브랜드와 감성을 연결하는
          인터랙티브 포트폴리오 프로젝트입니다.

          <br />
          <br />

          사용자 경험을 중심으로
          직관적인 인터페이스와
          감각적인 비주얼 흐름을 구현했습니다.

        </p>

        <button className="view-btn">
          View Project →
        </button>

      </div>

    </div>

  </div>

</section>
    </>
  )
}

export default App