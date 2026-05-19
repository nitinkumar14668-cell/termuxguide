export type ToolCategory = 'All' | 'Hacking' | 'Programming' | 'Utilities' | 'OS';

export interface TermuxTool {
  id: string;
  name: string;
  description: string;
  category: ToolCategory;
  commands: string[];
  dependencies?: string[];
}

const parseTools = (category: ToolCategory, data: string): TermuxTool[] => {
  return data
    .trim()
    .split('\n')
    .filter((line) => line.trim() !== '')
    .map((line) => {
      const [name, description, cmdString, depsString] = line.split('|');
      const commands = cmdString.split(';').map((c) => c.trim()).filter((c) => c !== '');
      const dependencies = depsString ? depsString.split(',').map((d) => d.trim()) : [];
      const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return { id, name, description, category, commands, dependencies };
    });
};

const hackingData = `
Nmap|Network exploration tool and security / port scanner.|pkg install nmap -y|pkg
Metasploit Framework|Advanced penetration testing and exploit development platform.|pkg install wget -y;wget https://raw.githubusercontent.com/gushmazuko/metasploit_in_termux/master/metasploit.sh;chmod +x metasploit.sh;./metasploit.sh|wget,ruby
SQLMap|Automated SQL injection and database takeover tool.|pkg install python git -y;git clone https://github.com/sqlmapproject/sqlmap.git;cd sqlmap;python sqlmap.py -h|python,git
Zphisher|Automated Phishing Tool with 30+ templates.|pkg install git php openssh curl -y;git clone https://github.com/htr-tech/zphisher.git;cd zphisher;bash zphisher.sh|git,php,openssh,curl
Hydra|Very fast network logon cracker which supports many different services.|pkg install hydra -y|pkg
John the Ripper|Advanced password cracker, offline password cracking.|pkg install root-repo -y;pkg install john -y|root-repo
Hashcat|World's fastest and most advanced password recovery utility.|pkg install hashcat -y|pkg
Wireshark|Network protocol analyzer (requires root/GUI for full feature, termux uses tshark).|pkg install root-repo -y;pkg install wireshark -y|root-repo
Tshark|Terminal-based Wireshark equivalent for network packet capture.|pkg install root-repo -y;pkg install tshark -y|root-repo
Aircrack-ng|WiFi security auditing tool suite (Requires root & compatible wifi adapter).|pkg install root-repo -y;pkg install aircrack-ng -y|root-repo
Bettercap|Swiss army knife for WiFi, Bluetooth, and Ethernet networks.|pkg install root-repo -y;pkg install bettercap -y|root-repo
Kismet|Wireless network and device detector, sniffer, wardriving tool.|pkg install root-repo -y;pkg install kismet -y|root-repo
Nikto|Web server scanner which performs comprehensive tests for vulnerabilities.|pkg install perl git -y;git clone https://github.com/sullo/nikto.git;cd nikto/program;perl nikto.pl -h|perl,git
WPScan|Black box WordPress vulnerability scanner.|pkg install ruby libffi -y;gem install wpscan|ruby,libffi
Routersploit|Exploitation Framework for Embedded Devices (Routers).|pkg install python git libffi -y;git clone https://github.com/threat9/routersploit;cd routersploit;pip install -r requirements.txt;python rsf.py|python,git
Setoolkit|Social-Engineer Toolkit aimed at penetration testing around Social-Engineering.|pkg install python git -y;git clone https://github.com/trustedsec/social-engineer-toolkit setoolkit;cd setoolkit;pip install -r requirements.txt;python setup.py|python,git
Fsociety|A Penetration Testing Framework (contains many tools).|pkg install python git -y;git clone https://github.com/Manisso/fsociety.git;cd fsociety;bash install.sh|python,git
Lazymux|Termux tool installer script. Installs many tools automatically.|pkg install python git -y;git clone https://github.com/Gameye98/Lazymux.git;cd Lazymux;python lazymux.py|python,git
Tool-X|Hacking Tool Installer. A tool to install hacking tools in Termux.|pkg install git python -y;git clone https://github.com/Rajkumrdusad/Tool-X.git;cd Tool-X;chmod +x install.aex;./install.aex|git,python
TBomb|A free and open-source SMS/Call bomber for Linux and Termux.|pkg install python git -y;git clone https://github.com/TheSpeedX/TBomb.git;cd TBomb;pip install -r requirements.txt;python tbomb.py|python,git
Cupp|Common User Passwords Profiler. Used for generating personalized dictionaries.|pkg install python git -y;git clone https://github.com/Mebus/cupp.git;cd cupp;python cupp.py -h|python,git
Crunch|Wordlist generator where you can specify a standard character set or a character set you specify.|pkg install x11-repo -y;pkg install crunch -y|x11-repo
Cewl|Custom Word List generator. Spiders a website and generates a word list.|pkg install ruby git -y;git clone https://github.com/digininja/CeWL.git;cd CeWL;bundle install;ruby cewl.rb -h|ruby,git
Dirb|Web Content Scanner. Looks for existing/hidden files/directories.|pkg install dirb -y|pkg
Gobuster|Directory/File, DNS and VHost busting tool written in Go.|pkg install golang git -y;go install github.com/OJ/gobuster/v3@latest|golang,git
Wfuzz|The Web Fuzzer. Useful for finding hidden directories, parameters.|pkg install python clang x11-repo -y;pip install wfuzz|python,clang
Ffuf|Fast web fuzzer written in Go.|pkg install golang -y;go install github.com/ffuf/ffuf@latest|golang
Dnsrecon|DNS Enumeration Script.|pkg install python git -y;git clone https://github.com/darkoperator/dnsrecon.git;cd dnsrecon;pip install -r requirements.txt;python dnsrecon.py -h|python,git
Dnsenum|Multithreaded perl script to enumerate DNS information of a domain.|pkg install perl -y;cpan install Net::DNS;git clone https://github.com/fwaeytens/dnsenum.git;cd dnsenum;perl dnsenum.pl|perl,git
Fierce|DNS reconnaissance tool for locating non-contiguous IP space.|pkg install python git -y;git clone https://github.com/mschwager/fierce.git;cd fierce;pip install -r requirements.txt;python fierce.py -h|python,git
TheHarvester|E-mail, subdomain and people names harvester.|pkg install python git -y;git clone https://github.com/laramies/theHarvester.git;cd theHarvester;pip install -r requirements.txt;python theHarvester.py -h|python,git
Dmitry|Deepmagic Information Gathering Tool.|pkg install dmitry -y|pkg
Recon-ng|Full-featured Web Reconnaissance framework written in Python.|pkg install python git -y;git clone https://github.com/lanmaster53/recon-ng.git;cd recon-ng;pip install -r REQUIREMENTS;python recon-ng|python,git
Sherlock|Hunt down social media accounts by username across social networks.|pkg install python git -y;git clone https://github.com/sherlock-project/sherlock.git;cd sherlock;pip install -r requirements.txt;python sherlock|python,git
Photon|Incredibly fast crawler designed for OSINT.|pkg install python git -y;git clone https://github.com/s0md3v/Photon.git;cd Photon;pip install -r requirements.txt;python photon.py -u http://example.com|python,git
Striker|Offensive Information and Vulnerability Scanner.|pkg install python git -y;git clone https://github.com/s0md3v/Striker.git;cd Striker;pip install -r requirements.txt;python striker.py example.com|python,git
Xsstrike|Most advanced XSS Scanner.|pkg install python git -y;git clone https://github.com/s0md3v/XSStrike.git;cd XSStrike;pip install -r requirements.txt;python xsstrike.py -u "http://example.com/search?q=query"|python,git
Dalfox|Fast tool for finding XSS vulnerabilities.|pkg install golang -y;go install github.com/hahwul/dalfox/v2@latest|golang
Sqliv|Massive SQL Injection Vulnerability Scanner.|pkg install python git -y;git clone https://github.com/the-robot/sqliv.git;cd sqliv;pip install -r requirements.txt;python sqliv.py -h|python,git
RedHawk|All in one tool for Information Gathering, Vulnerability Scanning and Crawling.|pkg install php git -y;git clone https://github.com/Tuhinshubhra/RED_HAWK;cd RED_HAWK;php rhawk.php|php,git
Th3inspector|An All-in-one OSINT tool for information gathering.|pkg install perl git -y;git clone https://github.com/Moham3dRiahi/Th3inspector.git;cd Th3inspector;chmod +x install.sh;./install.sh|perl,git
Xerosploit|Efficient and advanced man in the middle framework.|pkg install python git -y;git clone https://github.com/LionSec/xerosploit;cd xerosploit;python install.py|python,git
EasY_HaCk|Termux tool installer script. Over 100+ tools.|pkg install python git -y;git clone https://github.com/sabri-zaki/EasY_HaCk;cd EasY_HaCk;chmod +x install.sh;./install.sh|python,git
Slowloris|Low bandwidth, yet greedy and poisonous HTTP client.|pkg install python git -y;git clone https://github.com/gkbrk/slowloris.git;cd slowloris;python slowloris.py example.com|python,git
GoldenEye|HTTP DoS Test Tool. Exploits HTTP Keep Alive + NoCache.|pkg install python git -y;git clone https://github.com/jseidl/GoldenEye.git;cd GoldenEye;python goldeneye.py http://example.com|python,git
Hulk|HTTP Unbearable Load King. A web server DOS tool.|pkg install python git -y;git clone https://github.com/grafov/hulk.git;cd hulk;python hulk.py http://example.com|python,git
Hammer|Rapid Dos Tool.|pkg install python git -y;git clone https://github.com/cyweb/hammer.git;cd hammer;python hammer.py -s [IP] -p [PORT] -t [TURBO]|python,git
Xerxes|One of the most powerful DoS tools.|pkg install clang git -y;git clone https://github.com/zanyarjamal/xerxes;cd xerxes;gcc xerxes.c -o xerxes;./xerxes example.com 80|clang,git
Torghost|Script for making all traffic go through tor network.|pkg install python git -y;git clone https://github.com/SusmithKrishnan/torghost.git;cd torghost;chmod +x build.sh;./build.sh|python,git
Ngrok|Secure introspectable tunnels to localhost.|pkg install wget -y;wget https://bin.equinox.io/c/4VmDzA7iaHb/ngrok-stable-linux-arm.zip;unzip ngrok-stable-linux-arm.zip;chmod +x ngrok;./ngrok authtoken <your-token>|wget,unzip
Cloudflared|Cloudflare Tunnel daemon, replacement for ngrok.|pkg install cloudflared -y;cloudflared tunnel|pkg
Seeker|Accurately Locates Smartphones using Social Engineering.|pkg install python git php -y;git clone https://github.com/thewhiteh4t/seeker.git;cd seeker;bash install.sh;python seeker.py|python,git,php
SayCheese|Take webcam shots from target just by sending a malicious link.|pkg install git php -y;git clone https://github.com/hangetzzu/saycheese;cd saycheese;bash saycheese.sh|git,php
CamPhish|Grab cam shots from target's phone front camera or PC webcam.|pkg install git php wget -y;git clone https://github.com/techchipnet/CamPhish;cd CamPhish;bash camphish.sh|git,php,wget
Infect|Simple bash script for creating android payloads.|pkg install git ruby -y;git clone https://github.com/noob-hackers/infect;cd infect;bash infect.sh|git,ruby
AndroidPINCrack|Crack Android Pattern Locks and PINs.|pkg install python git -y;git clone https://github.com/thelinuxchoice/androidpincrack.git;cd androidpincrack;bash androidpincrack.sh|python,git
Termux-Lazysqlmap|Automated SQLMap wrapper for easier SQL injection.|pkg install python2 git -y;git clone https://github.com/verluchie/termux-lazysqlmap.git;cd termux-lazysqlmap;chmod +x *;./install.sh|python2,git
AngryFuzzer|Information gathering and fuzzing tool.|pkg install python git -y;git clone https://github.com/ihebski/angryFuzzer.git;cd angryFuzzer;pip install -r requirements.txt;python angryFuzzer.py -u http://example.com|python,git
Black-Hydra|A small program to shorten brute force sessions on hydra.|pkg install git python -y;git clone https://github.com/Gameye98/Black-Hydra.git;cd Black-Hydra;python blackhydra.py|git,python
`;

const programmingData = `
Python 3|A popular interpreted, high-level programming language.|pkg install python -y;python -V|pkg
Python 2|Legacy Python 2 environment.|pkg install python2 -y;python2 -V|pkg
Node.js|JavaScript runtime built on Chrome's V8 JavaScript engine.|pkg install nodejs -y;node -v|pkg
Node.js (LTS)|Long-term support version of Node.js.|pkg install nodejs-lts -y;node -v|pkg
Ruby|A dynamic, open source programming language with a focus on simplicity and productivity.|pkg install ruby -y;ruby -v|pkg
Perl|Highly capable, feature-rich programming language.|pkg install perl -y;perl -v|pkg
PHP|Popular general-purpose scripting language that is especially suited to web development.|pkg install php -y;php -v|pkg
Golang|Go is an open source programming language that makes it easy to build simple, reliable, and efficient software.|pkg install golang -y;go version|pkg
Rust|A language empowering everyone to build reliable and efficient software.|pkg install rust -y;rustc --version|pkg
Clang (C/C++)|C language family frontend for LLVM.|pkg install clang -y;clang --version|pkg
GCC|GNU Compiler Collection. (Termux uses clang by default, but provides gcc aliases sometimes).|pkg install clang -y|pkg
Make|A tool which controls the generation of executables and other non-source files.|pkg install make -y|pkg
CMake|Cross-platform family of tools designed to build, test and package software.|pkg install cmake -y|pkg
GDB|The GNU Project Debugger.|pkg install gdb -y|pkg
Lua|Powerful, efficient, lightweight, embeddable scripting language.|pkg install lua -y;lua -v|pkg
Dart|Client-optimized language for fast apps on any platform.|pkg install dart -y;dart --version|pkg
Elixir|Dynamic, functional language designed for building scalable and maintainable applications.|pkg install elixir -y;elixir -v|pkg
Erlang|Programming language used to build massively scalable soft real-time systems.|pkg install erlang -y;erl|pkg
Kotlin|Cross-platform, statically typed, general-purpose programming language with type inference.|pkg install kotlin -y;kotlin -version|pkg
OpenJDK 17|Java Runtime Environment and Development Kit.|pkg install openjdk-17 -y;java -version|pkg
Scala|Combining object-oriented and functional programming in one concise, high-level language.|pkg install scala -y|pkg
Swift|General-purpose, multi-paradigm, compiled programming language developed by Apple.|pkg install swift -y;swift --version|pkg
Nim|Statically typed compiled systems programming language.|pkg install nim -y;nim -v|pkg
Zig|General-purpose programming language and toolchain for maintaining robust, optimal and reusable software.|pkg install zig -y;zig version|pkg
Vlang|Simple, fast, safe, compiled language for developing maintainable software.|pkg install vlang -y;v version|pkg
Julia|High-level, high-performance, dynamic programming language.|pkg install julia -y;julia --version|pkg
Bash|GNU Bourne-Again SHell.|pkg install bash -y;bash --version|pkg
Zsh|A shell designed for interactive use, although it is also a powerful scripting language.|pkg install zsh -y;zsh --version|pkg
Fish|A smart and user-friendly command line shell for macOS, Linux, and the rest of the family.|pkg install fish -y;fish --version|pkg
Tcsh|An enhanced, but completely compatible version of the Berkeley UNIX C shell.|pkg install tcsh -y;tcsh --version|pkg
Yasm|A complete rewrite of the NASM assembler.|pkg install yasm -y|pkg
Nasm|The Netwide Assembler, an 80x86 and x86-64 assembler.|pkg install nasm -y|pkg
Valgrind|An instrumentation framework for building dynamic analysis tools.|pkg install valgrind -y|pkg
LLVM|A collection of modular and reusable compiler and toolchain technologies.|pkg install llvm -y|pkg
LLDB|The LLDB Debugger.|pkg install lldb -y|pkg
Yarn|Fast, reliable, and secure dependency management for JavaScript.|npm install -g yarn|npm
PNPM|Fast, disk space efficient package manager for JavaScript.|npm install -g pnpm|npm
TypeScript|Typed JavaScript at Any Scale.|npm install -g typescript;tsc --version|npm
Docker|Termux currently only supports the Docker CLI (needs remote daemon).|pkg install docker -y|pkg
Git|Version control system for tracking changes in computer files.|pkg install git -y;git --version|pkg
SVN|Subversion, an open source version control system.|pkg install subversion -y|pkg
MariaDB|Open source relational database management system.|pkg install mariadb -y;mysqld_safe &|pkg
PostgreSQL|Powerful, open source object-relational database system.|pkg install postgresql -y;initdb ~/pg;pg_ctl -D ~/pg start|pkg
SQLite|C-language library that implements a small, fast, self-contained, high-reliability, full-featured, SQL database engine.|pkg install sqlite -y;sqlite3|pkg
Redis|Open source, in-memory data structure store, used as a database, cache, and message broker.|pkg install redis -y;redis-server|pkg
`;

const utilitiesData = `
Update & Upgrade|Fetch latest package lists and update installed packages.|pkg update -y;pkg upgrade -y|pkg
Wget|Utility for non-interactive download of files from the Web.|pkg install wget -y|pkg
Curl|Command line tool and library for transferring data with URLs.|pkg install curl -y|pkg
Tar|GNU version of the tar archiving utility.|pkg install tar -y|pkg
Zip & Unzip|Compression and decompression tools for .zip format.|pkg install zip unzip -y|pkg
Gzip|GNU compression and decompression tool.|pkg install gzip -y|pkg
Bzip2|High-quality data compressor.|pkg install bzip2 -y|pkg
Xz-utils|XZ-format compression utilities.|pkg install xz-utils -y|pkg
P7zip|Command line version of 7-zip.|pkg install p7zip -y|pkg
Unrar|Extract RAR archives.|pkg install unrar -y|pkg
Nano|Friendly and easy to use text editor.|pkg install nano -y|pkg
Vim|Highly configurable text editor built to make creating and changing any kind of text very efficient.|pkg install vim -y|pkg
Neovim|Vim-fork focused on extensibility and usability.|pkg install neovim -y|pkg
Emacs|An extensible, customizable, free/libre text editor and more.|pkg install emacs -y|pkg
Micro|A modern and intuitive terminal-based text editor.|pkg install micro -y|pkg
Tmux|Terminal multiplexer: it enables a number of terminals to be created, accessed, and controlled from a single screen.|pkg install tmux -y|pkg
Screen|Screen manager with VT100/ANSI terminal emulation.|pkg install screen -y|pkg
Htop|Interactive process viewer for Unix systems.|pkg install htop -y|pkg
Btop|Resource monitor that shows usage and stats for processor, memory, disks, network and processes.|pkg install btop -y|pkg
Top|Displays Linux processes.|pkg install procps -y|pkg
Ps & Kill|Process snapshot and termination utilities.|pkg install procps -y|pkg
Neofetch|A command-line system information tool written in bash 3.2+.|pkg install neofetch -y;neofetch|pkg
Fastfetch|Like neofetch, but much faster because written mostly in C.|pkg install fastfetch -y;fastfetch|pkg
Figlet|Program for making large letters out of ordinary text.|pkg install figlet -y;figlet Hello|pkg
Toilet|A free replacement for the FIGlet utility.|pkg install toilet -y;toilet -f mono12 Termux|pkg
Cowsay|A configurable talking cow.|pkg install cowsay -y;cowsay Moo|pkg
Fortune|Prints a random, hopefully interesting, adage.|pkg install fortune -y;fortune|pkg
Cmatrix|A curse-based Matrix like screen for Linux.|pkg install cmatrix -y;cmatrix|pkg
Sl|Steam Locomotive runs across your terminal when you type sl as you meant to type ls.|pkg install sl -y;sl|pkg
Hollywood|Fill your terminal with Hollywood melodrama hackers.|pkg install ubuntu-mac-fonts hollywood -y;hollywood|pkg
Asciiquarium|An aquarium/sea animation in ASCII art.|pkg install perl gdbm -y;cpan install Term::Animation;wget http://www.robobunny.com/projects/asciiquarium/asciiquarium.tar.gz;tar -zxvf asciiquarium.tar.gz;cd asciiquarium_1.1;chmod +x asciiquarium;cp asciiquarium ../../usr/bin/|perl,wget
OpenSSH|The premier connectivity tool for remote login with the SSH protocol.|pkg install openssh -y;sshd|pkg
Rsync|Fast, versatile, remote (and local) file-copying tool.|pkg install rsync -y|pkg
Proxychains-ng|A hook preloader that allows routing TCP traffic of existing dynamically linked programs through proxies.|pkg install proxychains-ng -y|pkg
Tor|Free software and an open network that helps you defend against traffic analysis.|pkg install tor -y;tor|pkg
Macchanger|Utility for viewing/manipulating the MAC address of network interfaces.|pkg install root-repo -y;pkg install macchanger -y|root-repo
Termux-API|Command line interface to device API (vibrate, camera, sms, etc). Requires the Termux:API app.|pkg install termux-api -y|pkg
Termux-Auth|Module for password authentication in Termux.|pkg install termux-auth -y|pkg
Termux-Services|A set of scripts for running services (like sshd, mpd, nginx, etc).|pkg install termux-services -y|pkg
Cronie|Cron daemon for scheduling tasks.|pkg install cronie -y;crond|pkg
Dnsutils|Clients provided with BIND (dig, nslookup, host).|pkg install dnsutils -y;dig google.com|pkg
Iproute2|Collection of utilities for controlling TCP/IP networking and traffic control in Linux.|pkg install iproute2 -y;ip a|pkg
Imagemagick|Create, edit, compose, or convert bitmap images.|pkg install imagemagick -y;magick --version|pkg
FFmpeg|A complete, cross-platform solution to record, convert and stream audio and video.|pkg install ffmpeg -y;ffmpeg -version|pkg
YT-DLP|A youtube-dl fork with additional features and fixes. Download videos from YouTube and other sites.|pkg install python -y;pip install yt-dlp|python
SoX|Sound eXchange - the Swiss Army knife of audio manipulation.|pkg install sox -y|pkg
Mpv|A free, open source, and cross-platform media player.|pkg install mpv -y|pkg
Cmus|Small, fast and powerful console music player.|pkg install cmus -y;cmus|pkg
Transmission|A fast, easy, and free BitTorrent client.|pkg install transmission -y;transmission-cli|pkg
Rtorrent|Ncurses BitTorrent client based on libTorrent.|pkg install rtorrent -y|pkg
Weechat|Fast, light and extensible chat client.|pkg install weechat -y;weechat|pkg
Irssi|IRC client for UNIX systems.|pkg install irssi -y;irssi|pkg
Mutt|A small but very powerful text-based mail client.|pkg install mutt -y|pkg
Alpine|A fast, easy to use email client.|pkg install alpine -y|pkg
Lynx|A text browser for the World Wide Web.|pkg install lynx -y|pkg
W3m|A text-based web browser as well as a pager.|pkg install w3m -y|pkg
Ranger|A VIM-inspired filemanager for the console.|pkg install ranger -y;ranger|pkg
Nnn|Tiny, lightning fast, feature-packed file manager.|pkg install nnn -y;nnn|pkg
Midnight Commander|A visual file manager.|pkg install mc -y;mc|pkg
Tree|List contents of directories in a tree-like format.|pkg install tree -y;tree|pkg
Fzf|A command-line fuzzy finder.|pkg install fzf -y|pkg
Jq|Command-line JSON processor.|pkg install jq -y|pkg
Yq|Command-line YAML, XML, TOML processor.|pkg install yq -y|pkg
Bat|A cat(1) clone with syntax highlighting and Git integration.|pkg install bat -y|pkg
Ripgrep|Recursively searches directories for a regex pattern while respecting your gitignore.|pkg install ripgrep -y;rg pattern|pkg
Fd|A simple, fast and user-friendly alternative to find.|pkg install fd -y;fd pattern|pkg
Eza|A modern replacement for ls.|pkg install eza -y;eza -la|pkg
Gh|GitHub official command line tool.|pkg install gh -y;gh auth login|pkg
Taskwarrior|Manage your TODO list from the command line.|pkg install tasksh -y|pkg
Awk|Pattern scanning and processing language.|pkg install gawk -y|pkg
Sed|Stream editor for filtering and transforming text.|pkg install sed -y|pkg
Bc & Dc|Arbitrary precision calculators.|pkg install bc dc -y|pkg
Less & More|File perusal and terminal pagers.|pkg install less -y|pkg
Coreutils|Basic file, shell and text manipulation utilities.|pkg install coreutils -y|pkg
Diffutils|Show differences between files.|pkg install diffutils -y|pkg
Findutils|Basic directory searching utilities.|pkg install findutils -y|pkg
Termux-Exec|An execve() wrapper to fix hardcoded paths in scripts.|pkg install termux-exec -y|pkg
`;

const osData = `
Ubuntu (PRoot)|Run Ubuntu Linux environment inside Termux natively using proot-distro.|pkg install proot-distro -y;proot-distro install ubuntu;proot-distro login ubuntu|proot-distro
Debian (PRoot)|Run Debian Linux environment inside Termux natively.|pkg install proot-distro -y;proot-distro install debian;proot-distro login debian|proot-distro
Arch Linux (PRoot)|Run Arch Linux environment inside Termux natively.|pkg install proot-distro -y;proot-distro install archlinux;proot-distro login archlinux|proot-distro
Alpine Linux (PRoot)|Run Alpine Linux environment inside Termux natively. Lightweight.|pkg install proot-distro -y;proot-distro install alpine;proot-distro login alpine|proot-distro
Fedora (PRoot)|Run Fedora Linux environment inside Termux natively.|pkg install proot-distro -y;proot-distro install fedora;proot-distro login fedora|proot-distro
Kali NetHunter (Rootless)|Run Kali Linux on Termux without root.|pkg install wget -y;wget -O install-nethunter-termux https://offs.ec/2MceZWr;chmod +x install-nethunter-termux;./install-nethunter-termux|wget
Parrot OS (Rootless)|Run Parrot Security OS inside Termux.|pkg install wget proot -y;wget https://raw.githubusercontent.com/RiSecID/parrot-os/master/parrot.sh;bash parrot.sh|wget,proot
Manjaro (PRoot)|Run Manjaro Linux inside Termux.|pkg install proot-distro -y;proot-distro install manjaro;proot-distro login manjaro|proot-distro
Void Linux (PRoot)|Run Void Linux environment inside Termux natively.|pkg install proot-distro -y;proot-distro install void;proot-distro login void|proot-distro
OpenSUSE (PRoot)|Run OpenSUSE Linux environment inside Termux natively.|pkg install proot-distro -y;proot-distro install opensuse;proot-distro login opensuse|proot-distro
CentOS / AlmaLinux (PRoot)|Run Enterprise Linux inside Termux.|pkg install proot-distro -y;proot-distro install almalinux;proot-distro login almalinux|proot-distro
QEMU System x86_64|A generic and open source machine emulator and virtualizer (full system).|pkg install qemu-system-x86-64 -y|pkg
QEMU System ARM|A generic and open source machine emulator and virtualizer (ARM system).|pkg install qemu-system-arm -y|pkg
Bochs|A highly portable open source IA-32 (x86) PC emulator written in C++.|pkg install bochs -y|pkg
DOSBox|An emulator program which simulates an IBM PC compatible computer running a DOS operating system.|pkg install dosbox -y|pkg
AnLinux|Not a standalone command, but script to setup linux. Generates bash scripts to run various distros.|pkg install wget -y;wget https://raw.githubusercontent.com/EXALAB/AnLinux-Resources/master/Scripts/Installer/Ubuntu/ubuntu.sh;bash ubuntu.sh|wget
Alpine Linux (Edge)|Run bleeding edge Alpine Linux inside Termux.|pkg install proot-distro -y;proot-distro install alpine-edge;proot-distro login alpine-edge|proot-distro
Slackware (PRoot)|Run Slackware Linux via custom proot environment.|pkg install wget proot -y;wget https://raw.githubusercontent.com/gushmazuko/slackware-termux/master/install.sh;bash install.sh|wget,proot
`;

export const TERMUX_TOOLS: TermuxTool[] = [
  ...parseTools('Hacking', hackingData),
  ...parseTools('Programming', programmingData),
  ...parseTools('Utilities', utilitiesData),
  ...parseTools('OS', osData),
];
