import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, Calendar, User, LogOut } from "lucide-react";
import { useState } from "react";

interface NavigationProps {
  isLoggedIn?: boolean;
  isAdmin?: boolean;
  userName?: string;
  onLogout?: () => void;
}

export default function Navigation({ isLoggedIn = false, isAdmin = false, userName, onLogout }: NavigationProps) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  return (
    <nav className="sticky top-0 z-50 border-b bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/">
            <a className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-3 py-2 -ml-3" data-testid="link-home">
              <Calendar className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">Royal Plaza</span>
            </a>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/">
              <a 
                className={`text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md ${isActive('/') ? 'text-primary' : 'text-foreground'}`}
                data-testid="link-nav-home"
              >
                Home
              </a>
            </Link>
            {isLoggedIn && !isAdmin && (
              <Link href="/booking">
                <a 
                  className={`text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md ${isActive('/booking') ? 'text-primary' : 'text-foreground'}`}
                  data-testid="link-nav-booking"
                >
                  Book a Table
                </a>
              </Link>
            )}
            {isAdmin && (
              <Link href="/admin/dashboard">
                <a 
                  className={`text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md ${isActive('/admin/dashboard') ? 'text-primary' : 'text-foreground'}`}
                  data-testid="link-nav-dashboard"
                >
                  Dashboard
                </a>
              </Link>
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <>
                <div className="flex items-center gap-2 px-3 py-2 text-sm" data-testid="text-username">
                  <User className="h-4 w-4" />
                  <span>{userName}</span>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={onLogout}
                  data-testid="button-logout"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm" data-testid="button-login">
                    Login
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm" data-testid="button-signup">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden p-2 hover-elevate active-elevate-2 rounded-md"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-menu-toggle"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-2 border-t">
            <Link href="/">
              <a 
                className={`block px-3 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2 ${isActive('/') ? 'text-primary' : 'text-foreground'}`}
                onClick={() => setMobileMenuOpen(false)}
                data-testid="link-mobile-home"
              >
                Home
              </a>
            </Link>
            {isLoggedIn && !isAdmin && (
              <Link href="/booking">
                <a 
                  className={`block px-3 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2 ${isActive('/booking') ? 'text-primary' : 'text-foreground'}`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="link-mobile-booking"
                >
                  Book a Table
                </a>
              </Link>
            )}
            {isAdmin && (
              <Link href="/admin/dashboard">
                <a 
                  className={`block px-3 py-2 rounded-md text-sm font-medium hover-elevate active-elevate-2 ${isActive('/admin/dashboard') ? 'text-primary' : 'text-foreground'}`}
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="link-mobile-dashboard"
                >
                  Dashboard
                </a>
              </Link>
            )}
            <div className="pt-4 space-y-2">
              {isLoggedIn ? (
                <>
                  <div className="px-3 py-2 text-sm" data-testid="text-mobile-username">
                    <User className="h-4 w-4 inline mr-2" />
                    {userName}
                  </div>
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={() => {
                      onLogout?.();
                      setMobileMenuOpen(false);
                    }}
                    data-testid="button-mobile-logout"
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link href="/login">
                    <Button 
                      variant="ghost" 
                      className="w-full" 
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid="button-mobile-login"
                    >
                      Login
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button 
                      className="w-full" 
                      onClick={() => setMobileMenuOpen(false)}
                      data-testid="button-mobile-signup"
                    >
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
