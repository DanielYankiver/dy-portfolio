import { profile } from '../../data/content';
import useTypewriter from '../../hooks/useTypewriter';
import avatarLogo from '../../assets/avatar-logo.png';
import avatarReal from '../../assets/avatar-real.jpg';
import './Hero.css';

function Hero() {
  const { typed, done } = useTypewriter('whoami', 90, 600);

  return (
    <section id="top" className="hero">
      <div className="hero__inner">
        <div className="hero__terminal">
          <p className="hero__prompt">
            <span className="hero__user">guest@dy-os</span>
            <span className="hero__path">:~$</span> {typed}
            {!done && <span className="hero__caret">█</span>}
          </p>

          <div className={`hero__output ${done ? 'hero__output--show' : ''}`}>
            <h1 className="hero__name glitch" data-text="DANIEL YANKIVER">
              DANIEL YANKIVER
            </h1>
            <p className="hero__title">{profile.title}</p>
            <p className="hero__summary">{profile.summary}</p>
            <div className="hero__actions">
              <a href="#work" className="hero__btn">
                [ ./view_work ]
              </a>
              <a href="#contact" className="hero__btn hero__btn--alt">
                [ ./contact ]
              </a>
            </div>
          </div>
        </div>

        <div className={`hero__avatar-wrap ${done ? 'hero__output--show' : ''}`}>
          <div className="avatar">
            <img className="avatar__logo" src={avatarLogo} alt="Daniel Yankiver logo" />
            <img className="avatar__real" src={avatarReal} alt="Daniel Yankiver" />
            <span className="avatar__static" aria-hidden="true" />
          </div>
          <p className="avatar__caption">[ hover to decrypt identity ]</p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
