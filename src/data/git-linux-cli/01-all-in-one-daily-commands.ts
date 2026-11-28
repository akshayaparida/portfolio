import { LearningModule } from "@/types/learning";

export const allInOneDailyCommandsModule: LearningModule = {
  id: "all-in-one-daily-commands",
  title: "Git, GitHub & Linux CLI — All-in-One",
  description:
    "All-in-one daily command reference covering Git workflows, undo/recovery, GitHub SSH & gh CLI, and Linux terminal commands for everyday engineering work.",
  status: "completed",
  tags: ["CLI", "Daily Work", "Git", "GitHub", "Linux", "Cheat Sheet"],
  skills: [
    "Git",
    "GitHub CLI (gh)",
    "SSH",
    "Linux Shell",
    "Bash",
    "Command Line (CLI)",
  ],
  keyLearnings: [
    "Daily Git cycle: status, diff, interactive staging, clean commits, pull --rebase, push",
    "Safe undo & disaster recovery with git restore, reset, revert, and reflog",
    "GitHub daily work using SSH keys, upstream fork syncing, and gh CLI PR workflows",
    "Linux daily productivity: files, search (find/rg/grep), pipes, permissions, processes, ports, and uv environments",
  ],
  detailedContent: `# Git, GitHub & Linux CLI — All-in-One Daily Reference

> [!NOTE]
> **Built for daily terminal speed.** Keep this page open as a single-scroll handbook for coding, debugging, shipping PRs, and managing Linux servers/workstations without relying on a GUI.

---

## 1. Daily 60-Second Cheat Sheet

\`\`\`bash
# Morning start: sync main cleanly without extra merge commits
git switch main && git pull --rebase origin main

# Start a feature branch -> edit code -> inspect changes
git switch -c feat/api-cache
git status -sb
git diff

# Stage selectively, commit cleanly, push to GitHub
git add -p
git commit -m "feat: add API response cache"
git push -u origin feat/api-cache
gh pr create --fill
\`\`\`

\`\`\`bash
# Daily Linux quick checks
pwd && ls -lah                  # Where am I & what files exist?
rg "TODO" src/                  # Fast text search across codebase
ss -tulpn | grep 3000           # Check what is using port 3000
df -h && free -h                # Disk & RAM usage check
\`\`\`

---

## 2. Git Setup, Config & \`.gitignore\`

Run once on a new machine so commits show your real identity and avoid line-ending or merge headaches:

\`\`\`bash
git config --global user.name "Akshaya Parida"
git config --global user.email "enquiries.akshayaparida@gmail.com"
git config --global init.defaultBranch main
git config --global pull.rebase true          # Clean linear pulls by default
git config --global fetch.prune true          # Auto-clean deleted remote branches
git config --global core.editor "code --wait" # Or "nano" / "vim"
git config --list --show-origin               # Verify active config & file source
\`\`\`

| File / Command | Purpose | Daily Note |
|:---|:---|:---|
| \`git init\` | Initialize a new Git repo | Creates hidden \`.git/\` history folder |
| \`git clone <url>\` | Download repo locally | Use SSH URL (\`git@github.com:...\`) to skip password prompts |
| \`git clone --depth 1 <url>\` | Shallow clone (latest snapshot only) | Huge time-saver for large repos |
| \`.gitignore\` | Ignore secrets, build artifacts, caches | Add \`.env\`, \`.venv/\`, \`node_modules/\`, \`__pycache__/\` **before** staging |

> [!TIP]
> **Forgot to add \`.env\` to \`.gitignore\` before committing?** Untrack it without deleting your local file:
> \`git rm --cached .env && echo ".env" >> .gitignore && git commit -m "chore: stop tracking .env"\`

---

## 3. Daily Git Cycle: Status, Diff, Stage & Commit

| Command | What It Does | Why Use It Daily |
|:---|:---|:---|
| \`git status -sb\` | Compact branch + staged/unstaged view | Cleaner than verbose \`git status\` |
| \`git diff\` | Unstaged edits (working tree vs index) | Review before \`git add\` |
| \`git diff --staged\` | Staged edits (index vs last commit) | Final check right before \`git commit\` |
| \`git add -p\` | Interactive hunk-by-hunk staging | Never accidentally commit \`console.log\` or debug code |
| \`git add -A\` / \`git add .\` | Stage all changes (including deletions) | Quick staging when all edits belong together |
| \`git commit -m "msg"\` | Record staged snapshot | Use Conventional Commits: \`feat:\`, \`fix:\`, \`docs:\`, \`refactor:\` |
| \`git commit --amend --no-edit\` | Fold newly staged fixes into last commit | Fix typos cleanly **before pushing** |
| \`git log --oneline --graph --decorate -n 15\` | Visual commit tree (last 15) | Instant branch & merge picture |
| \`git show <hash>\` | Inspect one commit's diff & metadata | Audit past changes quickly |

---

## 4. Branching, Merging, Rebasing & Stashing

Modern Git replaces ambiguous \`git checkout\` with **\`git switch\`** (branches) and **\`git restore\`** (files):

\`\`\`bash
# Create & switch to branch, or jump back to previous branch
git switch -c fix/login-bug     # Create + switch
git switch -                    # Toggle back to previous branch (just like cd -)
git branch -a                   # List local + remote branches
git branch -d fix/login-bug     # Safe delete (already merged)
git branch -D fix/login-bug     # Force delete unmerged branch
\`\`\`

### Merge vs Rebase

| Workflow | Command | When to Use |
|:---|:---|:---|
| **Sync with main (local feature branch)** | \`git switch feat/x && git rebase main\` | Keeps commit history clean & linear before opening PR |
| **Combine PR / shared branch** | \`git merge feat/x\` | Preserves exact merge point without rewriting shared commits |
| **Abort botched merge/rebase** | \`git merge --abort\` / \`git rebase --abort\` | Safely resets back to state before conflict |
| **Grab one specific commit** | \`git cherry-pick <commit-hash>\` | Port a hotfix to another branch cleanly |

### Stashing Unfinished Work

\`\`\`bash
git stash push -u -m "wip: auth form"  # Stash modified + untracked (-u) files with label
git stash list                         # Show stash stack (stash@{0}, stash@{1}...)
git stash pop                          # Re-apply latest stash and drop it from stack
git stash apply stash@{0}              # Re-apply without deleting stash
\`\`\`

---

## 5. Undo, Reset, Revert & Emergency Recovery (\`reflog\`)

### Choosing the Right Undo Command

| Situation | Command | Modifies Files? | Safe on Shared Branch? |
|:---|:---|:---|:---|
| Discard edits in unstaged file | \`git restore file.py\` | Yes (overwrites local changes) | N/A (not committed) |
| Unstage file (keep edits) | \`git restore --staged file.py\` | No | Yes |
| Undo last commit, **keep edits staged** | \`git reset --soft HEAD~1\` | No | Only before push |
| Undo last commit, **keep edits unstaged** | \`git reset HEAD~1\` (\`--mixed\`) | No | Only before push |
| Completely wipe last commit + edits | \`git reset --hard HEAD~1\` | **Yes (destructive!)** | No |
| Undo an **already pushed** commit cleanly | \`git revert <hash>\` | Creates a new inverse commit | **Yes (always safe!)** |

> [!WARNING]
> Never run \`git push --force\` blindly on shared branches. If you rebased your own feature branch and must update the remote, always use **\`git push --force-with-lease\`** — it aborts safely if someone else pushed new commits you haven't seen.

### Time-Travel Rescue: \`git reflog\` & \`git bisect\`

\`\`\`bash
# Accidentally ran git reset --hard or deleted a branch?
git reflog                      # Shows every local HEAD move (even after hard resets!)
git switch -c rescued <hash>    # Recover lost commits into a safe new branch

# Binary-search which commit introduced a bug:
git bisect start
git bisect bad                  # Current commit is broken
git bisect good <known-good-tag-or-hash>
# Git checks out midpoint commits -> mark each: git bisect good / git bisect bad
git bisect reset                # Return to original branch when finished
\`\`\`

---

## 6. GitHub Workflows: SSH, Forks & \`gh\` CLI

### One-Time SSH Authentication

\`\`\`bash
ssh-keygen -t ed25519 -C "enquiries.akshayaparida@gmail.com"
eval "\$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
cat ~/.ssh/id_ed25519.pub       # Copy output -> GitHub Settings -> SSH and GPG keys
ssh -T git@github.com           # Verify: "Hi akshayaparida! You've successfully authenticated..."
\`\`\`

### Remotes & Open-Source Fork Syncing

\`\`\`bash
git remote -v                                        # Inspect origin / upstream URLs
git remote add upstream git@github.com:org/repo.git  # Link original upstream repo
git fetch upstream && git switch main
git rebase upstream/main && git push origin main     # Keep fork main synced
\`\`\`

### GitHub CLI (\`gh\`) Daily Speed Commands

\`\`\`bash
gh auth status                  # Check logged-in GitHub account & protocol
gh repo clone owner/repo        # Clone cleanly using configured auth
gh repo create --public --source=. --push   # Publish local folder straight to GitHub
gh issue list                   # View open issues in current repo
gh pr create --fill             # Open PR using your commit messages
gh pr checkout 42               # Pull a teammate's PR #42 locally to test
gh pr status                    # Check review & CI status of your PRs
gh run watch                    # Live-tail GitHub Actions CI run in terminal
\`\`\`

---

## 7. Linux Navigation, Files & Disk Inspection

| Command | Action | Practical Daily Flags |
|:---|:---|:---|
| \`pwd\` | Print current directory path | Confirm location before \`rm\` or scripts |
| \`ls -lah\` | List all files, hidden (\`.\`), human sizes | \`ls -lt\` sorts newest-modified first |
| \`cd -\` / \`cd ~\` | Jump to previous dir / home dir | Fastest two-folder toggle |
| \`mkdir -p a/b/c\` | Create nested dirs cleanly | No error if parent exists |
| \`cp -rv src/ dst/\` | Copy directory recursively + verbose | Add \`-a\` to preserve permissions/symlinks |
| \`mv old new\` | Move or rename file/directory | Also checks nothing conflicts cleanly with \`mv -i\` |
| \`rm -ri dir/\` | Interactive recursive delete | Safer habit than blind \`rm -rf\` |
| \`ln -s /abs/target link\` | Create symbolic link (shortcut) | Always pass **absolute path** for \`target\` |
| \`head -n 20 file\` / \`tail -f app.log\` | Top 20 lines / live-follow growing log | Press \`Ctrl+C\` to stop \`tail -f\` |
| \`less file.log\` | Scroll large files smoothly | Press \`/pattern\` to search, \`q\` to quit |
| \`du -sh *\` | Disk usage per item in current folder | Pair with \`\| sort -h\` to spot space hogs |
| \`df -h\` | Free disk space across filesystems | Check when builds fail with "No space left" |

---

## 8. Linux Search, Text Processing, Pipes & Redirection

### Finding Files & Searching Text

\`\`\`bash
# Find files by name, extension, or modified time
find . -name "*.py"                      # Recursive filename glob search
find . -type f -mtime -1                 # Files edited in last 24 hours
find . -maxdepth 3 -name "pyvenv.cfg"    # Limit folder depth

# Search inside file contents (rg = ripgrep if installed, grep built-in everywhere)
grep -rn "TODO" src/                     # Recursive (-r) + line numbers (-n)
grep -ri --include="*.ts" "auth" src/    # Case-insensitive (-i), filter .ts files
rg "fetchData" src/                      # Blazing-fast search ignoring .gitignore
\`\`\`

### Pipes, Streams & Quick Text Tools

| Operator / Tool | Meaning | Example |
|:---|:---|:---|
| \`cmd1 \| cmd2\` | Send stdout of \`cmd1\` into stdin of \`cmd2\` | \`history \| grep docker\` |
| \`cmd > out.txt\` | Redirect stdout (overwrite file) | \`env > env_snapshot.txt\` |
| \`cmd >> out.txt\` | Append stdout to file | \`echo "export UV=1" >> ~/.bashrc\` |
| \`cmd > run.log 2>&1\` | Capture **both** stdout and stderr | \`python train.py > train.log 2>&1\` |
| \`cmd \| tee run.log\` | Show output in terminal **and** save to file | \`pytest \| tee test.log\` |
| \`wc -l\` / \`sort -u\` | Count lines / deduplicate lines | \`cat list.txt \| sort -u \| wc -l\` |
| \`cut -d',' -f1,3\` | Extract CSV/delimited columns | \`cut -d':' -f1 /etc/passwd\` |
| \`awk '{print \$1, \$NF}'\` | Print 1st and last whitespace columns | \`ps aux \| awk '{print \$2, \$11}'\` |
| \`sed -i 's/old/new/g' f\` | Find & replace in-place inside file | Preview first **without** \`-i\`! |
| \`jq .\` | Pretty-print & query JSON in CLI | \`curl -s api.github.com/users/akshayaparida \| jq '.public_repos'\` |

---

## 9. Permissions, Ownership & Archives

Linux file permission triads follow **User (u) / Group (g) / Others (o)**, each summing **Read (4) + Write (2) + Execute (1)**:

| Numeric | Symbolic | Meaning & Common Daily Use |
|:---|:---|:---|
| \`chmod +x script.sh\` | Add execute bit | Make shell or Python script directly runnable (\`./script.sh\`) |
| \`chmod 755 dir_or_bin\` | \`rwxr-xr-x\` | Standard for executables and directories |
| \`chmod 644 file.txt\` | \`rw-r--r--\` | Standard for source files & docs |
| \`chmod 600 ~/.ssh/id_ed25519\` | \`rw-------\` | **Mandatory** for SSH private keys (SSH refuses keys if open!) |
| \`chmod 700 ~/.ssh\` | \`rwx------\` | Required permission on \`.ssh\` folder |
| \`chown -R user:group dir/\` | Change owner recursively | Fix root-owned files created by \`sudo\` or Docker |

### Compression & Archives

\`\`\`bash
tar -czvf backup.tar.gz folder/   # Compress (-c) gzip (-z) verbose (-v) file (-f)
tar -xzvf backup.tar.gz           # Extract (-x) .tar.gz archive
tar -tf backup.tar.gz             # List contents without extracting
zip -r archive.zip folder/        # Create .zip archive
unzip archive.zip -d out_dir/     # Extract .zip into specific folder
\`\`\`

---

## 10. Processes, Ports, Services & Networking

### Managing Running Programs & Stuck Ports

\`\`\`bash
ps aux | grep python              # Find running Python processes & PIDs
top / htop                        # Live CPU, RAM & process monitor
lsof -i :3000                     # Find which PID is holding port 3000 (or ss -tulpn)
kill <PID>                        # Graceful terminate (SIGTERM)
kill -9 <PID>                     # Force kill (SIGKILL) if frozen
pkill -f "next-server"            # Kill processes matching command pattern
Ctrl+C / Ctrl+Z / fg / bg         # Interrupt, suspend, resume foreground/background job
nohup python server.py &          # Keep job running after closing terminal
\`\`\`

### System Services, Networking & Remote Transfer

\`\`\`bash
sudo systemctl status mysql       # Check service status (start / stop / restart)
journalctl -u mysql -n 50 --no-pager   # View last 50 log lines of a service
curl -I https://example.com       # Inspect HTTP status & response headers
curl -sS -o /dev/null -w "%{http_code}\\n" https://example.com  # Quick health check
ssh user@server-ip                # Connect to remote Linux server
ssh -L 5432:localhost:5432 user@server  # Tunnel remote DB port locally
scp file.pdf user@server:/tmp/    # Quick single-file copy over SSH
rsync -avz --progress src/ user@server:/dst/  # Incremental resumable folder sync
\`\`\`

---

## 11. Daily Python, \`uv\`, \`PATH\` & Shell Productivity

\`\`\`bash
which python3                     # Exact executable resolved on PATH
echo "\$PATH" | tr ':' '\\n'       # Inspect PATH directories cleanly line-by-line
export PATH="\$HOME/.local/bin:\$PATH"  # Add user tools (e.g., uv) to PATH in ~/.bashrc
source ~/.bashrc                  # Reload shell config after editing ~/.bashrc
\`\`\`

### Fast Python Environment Loop with \`uv\`

\`\`\`bash
uv venv .venv --python 3.12       # Create isolated project virtualenv
source .venv/bin/activate         # Activate venv (prompt shows (.venv))
uv pip install -r requirements.txt
uv pip list                       # Check installed packages inside venv
deactivate                        # Exit virtualenv cleanly
\`\`\`

---

## 12. Daily Troubleshooting Cookbook

1. **Committed to \`main\` instead of a feature branch (not pushed yet):**
   \`\`\`bash
   git branch feat/my-fix          # Save commits onto new branch
   git reset --hard origin/main    # Rewind main back to clean remote state
   git switch feat/my-fix          # Continue cleanly on feature branch
   \`\`\`
2. **Pull rejected because of local uncommitted changes:**
   \`\`\`bash
   git stash -u && git pull --rebase && git stash pop
   \`\`\`
3. **\`Permission denied (publickey)\` or \`ssh\` complains key permissions are too open:**
   \`\`\`bash
   chmod 700 ~/.ssh && chmod 600 ~/.ssh/id_ed25519
   \`\`\`
4. **Dev server says \`Error: listen EADDRINUSE: address already in use :::3000\`:**
   \`\`\`bash
   ss -tulpn | grep :3000          # Grab PID
   kill -9 <PID>                   # Free port 3000 immediately
   \`\`\`
5. **Find what suddenly filled your disk:**
   \`\`\`bash
   du -h --max-depth=1 ~ | sort -hr | head -n 15
   \`\`\`
`,
  practiceQuiz: [
    {
      id: "cli-q1",
      question:
        "You accidentally ran `git reset --hard HEAD~2` and lost two local commits. Which command lets you locate those commit hashes so you can recover them?",
      options: [
        "git status -sb",
        "git reflog",
        "git restore --staged .",
        "git cherry-pick --abort",
      ],
      correctAnswer: 1,
      explanation:
        "`git reflog` records every local movement of `HEAD` (including resets and branch switches), letting you run `git switch -c recovered <hash>` to restore lost commits.",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "Git Recovery",
    },
    {
      id: "cli-q2",
      question:
        "Which command undoes a commit that has ALREADY been pushed to a shared `main` branch without rewriting commit history?",
      options: [
        "git reset --hard HEAD~1",
        "git commit --amend",
        "git revert <commit-hash>",
        "git clean -fd",
      ],
      correctAnswer: 2,
      explanation:
        "`git revert` creates a brand-new commit containing the inverse changes, preserving shared history safely for teammates.",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "Git Undo",
    },
    {
      id: "cli-q3",
      question:
        "You already committed `.env` once, then added `.env` to `.gitignore`. How do you stop Git from tracking `.env` without deleting your local `.env` file?",
      options: [
        "git rm .env",
        "git rm --cached .env",
        "git clean -f .env",
        "git restore .env",
      ],
      correctAnswer: 1,
      explanation:
        "`git rm --cached .env` removes `.env` from Git's index while keeping the file intact on your disk.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "Git",
    },
    {
      id: "cli-q4",
      question:
        "After rebasing your own feature branch, why should you prefer `git push --force-with-lease` over `git push --force`?",
      options: [
        "It compresses network packets twice as fast",
        "It skips running remote pre-receive hooks",
        "It aborts safely if the remote branch received unexpected new commits",
        "It automatically merges conflicts on GitHub",
      ],
      correctAnswer: 2,
      explanation:
        "`--force-with-lease` checks that the remote branch still matches your last fetched ref before updating, preventing accidental overwrites of teammates' commits.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "GitHub",
    },
    {
      id: "cli-q5",
      question:
        "Why does SSH reject an identity private key `~/.ssh/id_ed25519` if it has `644` permissions, and what permission fixes it?",
      options: [
        "Key must be readable by everyone (`chmod 777`)",
        "Private keys must be readable/writable only by the owner (`chmod 600`)",
        "Private keys must be executable (`chmod +x`)",
        "Private keys must belong to `root` (`chown root`)",
      ],
      correctAnswer: 1,
      explanation:
        "OpenSSH refuses private keys accessible to group or other users. Setting `chmod 600 ~/.ssh/id_ed25519` (and `chmod 700 ~/.ssh`) secures it cleanly.",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "SSH",
    },
    {
      id: "cli-q6",
      question:
        "Which Linux command shows which process is currently listening on TCP port `3000`?",
      options: [
        "df -h | grep 3000",
        "ss -tulpn | grep 3000",
        "chmod 3000",
        "tar -tzvf 3000",
      ],
      correctAnswer: 1,
      explanation:
        "`ss -tulpn` lists listening TCP/UDP sockets along with process names and PIDs (`lsof -i :3000` also works).",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "Linux Networking",
    },
    {
      id: "cli-q7",
      question:
        "In bash, what does `python run.py > output.log 2>&1` accomplish?",
      options: [
        "Runs two copies of `run.py` in background",
        "Saves stdout to `output.log` and sends stderr to the screen",
        "Redirects both standard output (`1`) and standard error (`2`) into `output.log`",
        "Appends output without overwriting",
      ],
      correctAnswer: 2,
      explanation:
        "`> output.log` redirects fd `1` (stdout) to the file, and `2>&1` redirects fd `2` (stderr) to the same destination as fd `1`.",
      difficulty: "medium",
      type: "MCQ",
      topicTag: "Linux Shell",
    },
    {
      id: "cli-q8",
      question:
        "Which `tar` command creates a gzip-compressed archive named `logs.tar.gz` from the `logs/` folder?",
      options: [
        "tar -xzvf logs.tar.gz logs/",
        "tar -czvf logs.tar.gz logs/",
        "tar -tf logs.tar.gz logs/",
        "gzip -d logs/",
      ],
      correctAnswer: 1,
      explanation:
        "`-c` = create, `-z` = gzip compress, `-v` = verbose, `-f` = output archive filename (`-x` extracts instead).",
      difficulty: "easy",
      type: "MCQ",
      topicTag: "Linux Archives",
    },
  ],
};
