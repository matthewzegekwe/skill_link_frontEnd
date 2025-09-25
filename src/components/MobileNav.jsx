import React from 'react';
import { Home, User, FolderKanban, Briefcase, MapPin } from 'lucide-react';
import NavItem from './NavItem';

const MobileNav = ({ currentPage, handlePageChange }) => (
  <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 shadow-lg lg:hidden z-50">
    <div className="flex justify-around items-center p-2">
  <NavItem page="home" icon={Home} text="Home" currentPage={currentPage} handlePageChange={() => { window.location.hash = '#/home'; }} />
  <NavItem page="profile" icon={User} text="Profile" currentPage={currentPage} handlePageChange={() => { window.location.hash = '#/profile'; }} />
  <NavItem page="projects" icon={FolderKanban} text="Projects" currentPage={currentPage} handlePageChange={() => { window.location.hash = '#/projects'; }} />
  <NavItem page="wallet" icon={Briefcase} text="Wallet" currentPage={currentPage} handlePageChange={() => { window.location.hash = '#/wallet'; }} />
  <NavItem page="nearby-talents" icon={MapPin} text="Nearby" currentPage={currentPage} handlePageChange={() => { window.location.hash = '#/nearby-talents'; }} />
    </div>
  </div>
);

export default MobileNav;
