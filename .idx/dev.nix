{ pkgs, ... }: {
  # Which packages to make available in the shell
  packages = with pkgs; [
    nodejs_20 # Node.js
    yarn      # Yarn for package management
  ];

  # Scripts to run when the environment starts
  enterShell = ''
    echo "--- Minimal Environment Loaded ---"
    echo "Environment has been stabilized. Node.js and Yarn are available."
    echo "Node version: $(node --version)"
    echo "Yarn version: $(yarn --version)"
  '';
}
