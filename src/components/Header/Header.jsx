import { useEffect, useRef, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout, selectCurrentUser } from '@/features/auth/authSlice';
import { useCartCount } from '@/hooks/useCartCount';
import fallbackAvatar from '@/assets/icons/user-avatar.jpg';
import styles from './Header.module.css';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/locations', label: 'Locations' },
  { to: '/shop', label: 'Shop' },
];

function Header() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectCurrentUser);
  const cartCount = useCartCount();

  const [menuOpen, setMenuOpen] = useState(false);
  const profileRef = useRef(null);

  const displayName = user?.firstName || user?.username || 'User';
  const avatarSrc = user?.image || fallbackAvatar;

  // Закрытие выпадающего меню по клику вне его и по Escape
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleLogout = () => {
    setMenuOpen(false);
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
        <ul className={styles.navList}>
          {NAV_LINKS.map((link) => (
            <li key={link.to} className={styles.navItem}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/shop" className={styles.bagLink} aria-label={`Cart, items: ${cartCount}`}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="#222222"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={styles.bagIcon}
          >
            <path d="M6 8h12l1 12H5L6 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span className={styles.cartBadge}>{cartCount}</span>
        </Link>

        <div className={styles.profile} ref={profileRef}>
          <button
            type="button"
            className={styles.profileButton}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-label="Open user menu"
          >
            <img src={avatarSrc} alt="" className={styles.avatar} />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#222222"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className={styles.angleIcon}
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {menuOpen && (
            <div className={styles.dropdown} role="menu">
              <p className={styles.userName}>{displayName}</p>
              <button type="button" className={styles.logoutButton} onClick={handleLogout} role="menuitem">
                Logout
              </button>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Header;
