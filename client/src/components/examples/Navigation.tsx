import Navigation from '../Navigation';

export default function NavigationExample() {
  return (
    <Navigation 
      isLoggedIn={false}
      onLogout={() => console.log('Logout clicked')}
    />
  );
}
