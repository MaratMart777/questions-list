import Logo from "@/shared/assets/images/Logo.svg";
import styles from "@/widgets/header/ui/Header.module.css";

const Header = () => {
  return (
    <section className={styles.headerWrapper}>
      <div className="container">
        <div className={styles.header}>
          <div>
            <img src={Logo} alt="logo" />
          </div>
          <nav>
            <ul className={styles.nav}>
              <li>База вопросов</li>
              <li>Тренажёр</li>
              <li>Материалы</li>
              <li>Навыки (hh)</li>
            </ul>
          </nav>
          <div className={styles.btnsWrap}>
            <button className={styles.loginBtn}>Вход</button>
            <button className={styles.registrationBtn}>Регистрация</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
