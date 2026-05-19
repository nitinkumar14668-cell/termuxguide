export type ToolCategory = 'All' | 'Hacking' | 'Programming' | 'Utilities' | 'OS';

export interface TermuxTool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  commands: string[];
  dependencies?: string[];
}

export const TERMUX_TOOLS: TermuxTool[] = [
  {
    id: 'pkg-update',
    name: 'Update & Upgrade',
    description: 'Naye tools install karne se pehle Termux ko update aur upgrade karna zaroori hai.',
    category: 'Utilities',
    commands: [
      'pkg update',
      'pkg upgrade -y'
    ],
    dependencies: []
  },
  {
    id: 'python',
    name: 'Python',
    description: 'Python ek popular programming language hai jo scripting aur hacking tools me use hoti hai.',
    category: 'Programming',
    commands: [
      'pkg install python -y',
      'pkg install python2 -y'
    ],
    dependencies: ['pkg']
  },
  {
    id: 'git',
    name: 'Git',
    description: 'GitHub se repositories aur tools clone karne ke liye zaroori hai.',
    category: 'Utilities',
    commands: [
      'pkg install git -y'
    ],
    dependencies: ['pkg']
  },
  {
    id: 'nmap',
    name: 'Nmap',
    description: 'Network mapper. Ports scan aur network vulnerabilities detect karne ke liye popular tool.',
    category: 'Hacking',
    commands: [
      'pkg install nmap -y'
    ],
    dependencies: ['pkg']
  },
  {
    id: 'metasploit',
    name: 'Metasploit Framework',
    description: 'Advanced penetration testing aur exploits ke liye powerful framework.',
    category: 'Hacking',
    commands: [
      'pkg install wget -y',
      'wget https://raw.githubusercontent.com/gushmazuko/metasploit_in_termux/master/metasploit.sh',
      'chmod +x metasploit.sh',
      './metasploit.sh'
    ],
    dependencies: ['wget', 'ruby', 'curl']
  },
  {
    id: 'sqlmap',
    name: 'SQLMap',
    description: 'Automated SQL injection aur database takeover tool.',
    category: 'Hacking',
    commands: [
      'pkg install python git -y',
      'git clone https://github.com/sqlmapproject/sqlmap.git',
      'cd sqlmap',
      'python sqlmap.py -h'
    ],
    dependencies: ['python', 'git']
  },
  {
    id: 'zphisher',
    name: 'Zphisher',
    description: 'Ek automated phishing tool jisme 30+ templates available hain.',
    category: 'Hacking',
    commands: [
      'pkg install git php openssh curl -y',
      'git clone https://github.com/htr-tech/zphisher.git',
      'cd zphisher',
      'bash zphisher.sh'
    ],
    dependencies: ['git', 'php', 'openssh', 'curl']
  },
  {
    id: 'ubuntu',
    name: 'Ubuntu on Termux',
    description: 'Termux ke andar proot-distro use karke Ubuntu Linux install karein.',
    category: 'OS',
    commands: [
      'pkg install proot-distro -y',
      'proot-distro install ubuntu',
      'proot-distro login ubuntu'
    ],
    dependencies: ['proot-distro']
  },
  {
    id: 'c-cpp',
    name: 'C/C++ Compiler (Clang)',
    description: 'C aur C++ programs ko Termux par compile aur run karne ke liye.',
    category: 'Programming',
    commands: [
      'pkg install clang -y'
    ],
    dependencies: ['pkg']
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    description: 'JavaScript runtime environment servers aur scripts ke liye.',
    category: 'Programming',
    commands: [
      'pkg install nodejs -y'
    ],
    dependencies: ['pkg']
  },
  {
    id: 'neofetch',
    name: 'Neofetch',
    description: 'Terminal me system information stylish logo ke sath display karta hai.',
    category: 'Utilities',
    commands: [
      'pkg install neofetch -y',
      'neofetch'
    ],
    dependencies: ['pkg']
  },
  {
    id: 'termux-api',
    name: 'Termux:API',
    description: 'Android device features (camera, location, SMS) ko command line se access karein.',
    category: 'Utilities',
    commands: [
      'pkg install termux-api -y'
    ],
    dependencies: ['pkg']
  }
];
