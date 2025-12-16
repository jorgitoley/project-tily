import { User, Link, UserRole, LinkType } from '../types';

const USERS_KEY = 'bity_users';
const LINKS_KEY = 'bity_links';
const CURRENT_USER_KEY = 'bity_current_session';

// Helper to simulate delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- ADMIN CREDENTIALS ---
const ADMIN_EMAIL = 'georley@hotmail.com';
const ADMIN_PASS = 'geORge-3031-';

// --- AUTH SERVICES ---

export const loginUser = async (email: string, password: string): Promise<User | null> => {
  await delay(500);

  // Check hardcoded Admin
  if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
    const adminUser: User = {
      id: 'admin-001',
      email: ADMIN_EMAIL,
      name: 'Super Admin',
      role: UserRole.ADMIN,
      isPro: true,
      createdAt: Date.now()
    };
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(adminUser));
    return adminUser;
  }

  // Check regular users
  const users = getUsers();
  // In this mock, password is stored as simple property "password" (INSECURE for real apps, fine for mock)
  // We actually store the full user object including a hidden password field in the array for this demo
  const user = users.find((u: any) => u.email === email && u.password === password);
  
  if (user) {
    const safeUser: User = { ...user };
    // @ts-ignore
    delete safeUser.password; 
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    return safeUser;
  }
  
  return null;
};

export const registerUser = async (name: string, email: string, password: string): Promise<User | null> => {
  await delay(500);
  const users = getUsersRaw();
  
  if (users.find((u: any) => u.email === email)) {
    throw new Error("El usuario ya existe");
  }

  const newUser = {
    id: crypto.randomUUID(),
    email,
    password, // Storing plain text strictly for this demo.
    name,
    role: UserRole.USER,
    isPro: false,
    createdAt: Date.now()
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  const safeUser: User = { ...newUser };
  // @ts-ignore
  delete safeUser.password;
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
  
  return safeUser;
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem(CURRENT_USER_KEY);
  return stored ? JSON.parse(stored) : null;
};

export const upgradeUserToPro = async (userId: string): Promise<void> => {
    const users = getUsersRaw();
    const index = users.findIndex((u: User) => u.id === userId);
    if (index !== -1) {
        users[index].isPro = true;
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        
        // Update session if it's the current user
        const session = getCurrentUser();
        if (session && session.id === userId) {
            session.isPro = true;
            localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(session));
        }
    }
};

// --- DATA SERVICES ---

function getUsersRaw(): any[] {
  const stored = localStorage.getItem(USERS_KEY);
  return stored ? JSON.parse(stored) : [];
}

export const getUsers = (): User[] => {
  return getUsersRaw().map(u => {
    const safe = { ...u };
    delete safe.password;
    return safe;
  });
};

export const getLinks = (): Link[] => {
  const stored = localStorage.getItem(LINKS_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const getUserLinks = (userId: string): Link[] => {
  const links = getLinks();
  return links.filter(l => l.userId === userId);
};

export const createLink = async (linkData: Partial<Link>): Promise<Link> => {
  await delay(300);
  const links = getLinks();
  
  // Check limit for free users
  const userLinks = links.filter(l => l.userId === linkData.userId);
  const currentUser = getCurrentUser();
  
  if (!currentUser?.isPro && currentUser?.role !== UserRole.ADMIN && userLinks.length >= 5) {
      throw new Error("Límite gratuito alcanzado (5 enlaces). Por favor actualiza a Premium.");
  }

  const newLink: Link = {
    id: crypto.randomUUID(),
    userId: linkData.userId!,
    originalUrl: linkData.originalUrl || '',
    alias: linkData.alias || Math.random().toString(36).substring(2, 8),
    type: linkData.type || LinkType.SHORTENER,
    createdAt: Date.now(),
    clicks: 0,
    description: linkData.description,
    whatsappNumber: linkData.whatsappNumber,
    whatsappMessage: linkData.whatsappMessage
  };

  // Check alias collision
  if (links.find(l => l.alias === newLink.alias)) {
      throw new Error("Este alias ya está en uso. Intenta con otro.");
  }

  links.push(newLink);
  localStorage.setItem(LINKS_KEY, JSON.stringify(links));
  return newLink;
};

export const getLinkByAlias = (alias: string): Link | undefined => {
  const links = getLinks();
  return links.find(l => l.alias === alias);
};

export const incrementClick = (linkId: string) => {
    const links = getLinks();
    const index = links.findIndex(l => l.id === linkId);
    if (index !== -1) {
        links[index].clicks += 1;
        localStorage.setItem(LINKS_KEY, JSON.stringify(links));
    }
};

export const deleteLink = (linkId: string) => {
    const links = getLinks();
    const newLinks = links.filter(l => l.id !== linkId);
    localStorage.setItem(LINKS_KEY, JSON.stringify(newLinks));
};
