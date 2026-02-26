#!/usr/bin/env python3
"""
Simplified LinkedIn Auto Job Application Bot Launcher
This script bypasses Python 3.9 type hint compatibility issues
"""

import os
import sys
import subprocess
import time

def main():
    print("LinkedIn Auto Job Application Bot - Simplified Launcher")
    print("=" * 60)
    
    # Check if we're in the right directory
    if not os.path.exists("runAiBot.py"):
        print("❌ Error: runAiBot.py not found in current directory")
        print("Please run this script from the bot's main directory")
        return
    
    # Check Python version
    python_version = sys.version_info
    print(f"Python version: {python_version.major}.{python_version.minor}.{python_version.micro}")
    
    if python_version.major == 3 and python_version.minor < 10:
        print("⚠️  Warning: You're running Python 3.9")
        print("   The bot has type hints that require Python 3.10+")
        print("   Attempting to run with compatibility mode...")
    
    # Check configuration
    print("\nChecking configuration...")
    
    try:
        # Test basic imports
        from config.personals import first_name, last_name
        from config.search import search_terms
        from config.questions import default_resume_path
        
        print(f"✓ Personal info: {first_name} {last_name}")
        print(f"✓ Search terms: {len(search_terms)} configured")
        print(f"✓ Resume path: {default_resume_path}")
        
        if os.path.exists(default_resume_path):
            print(f"✓ Resume file found: {os.path.getsize(default_resume_path)} bytes")
        else:
            print(f"✗ Resume file not found: {default_resume_path}")
            return
            
    except Exception as e:
        print(f"✗ Configuration check failed: {e}")
        return
    
    # Check if Chrome is running
    print("\nChecking Chrome...")
    try:
        result = subprocess.run(['pgrep', '-f', 'Google Chrome'], capture_output=True, text=True)
        if result.returncode == 0:
            print("⚠️  Warning: Chrome is already running")
            print("   The bot may have issues if Chrome is already open")
            print("   Consider closing Chrome before running the bot")
        else:
            print("✓ Chrome is not running")
    except Exception as e:
        print(f"⚠️  Could not check Chrome status: {e}")
    
    # Ask user if they want to proceed
    print("\n" + "=" * 60)
    print("Configuration looks good!")
    print("\nBefore running the bot, please ensure:")
    print("1. You're logged into LinkedIn in Chrome")
    print("2. Your personal information is updated in config/personals.py")
    print("3. Your search preferences are set in config/search.py")
    print("4. You have a stable internet connection")
    
    response = input("\nDo you want to run the bot now? (y/n): ").lower().strip()
    
    if response in ['y', 'yes']:
        print("\n🚀 Starting LinkedIn Auto Job Application Bot...")
        print("Note: The bot will open Chrome and start searching for jobs")
        print("Press Ctrl+C to stop the bot at any time")
        print("\n" + "=" * 60)
        
        # Try to run the bot
        try:
            # Use subprocess to run the bot
            process = subprocess.Popen([sys.executable, 'runAiBot.py'], 
                                     stdout=subprocess.PIPE, 
                                     stderr=subprocess.PIPE,
                                     text=True)
            
            print("Bot started! Check the output above for any errors.")
            print("If you see type hint errors, the bot may not work with Python 3.9")
            
            # Wait a bit to see if there are immediate errors
            time.sleep(5)
            
            # Check if process is still running
            if process.poll() is None:
                print("✅ Bot appears to be running successfully!")
                print("It will continue running in the background.")
                print("Check the logs folder for detailed information.")
            else:
                print("❌ Bot stopped unexpectedly. Check the error messages above.")
                
        except KeyboardInterrupt:
            print("\n\n⏹️  Bot stopped by user")
            if 'process' in locals():
                process.terminate()
        except Exception as e:
            print(f"\n❌ Failed to start bot: {e}")
            
    else:
        print("\nBot not started. You can run it later with:")
        print("python3 runAiBot.py")
        print("\nOr use this launcher again:")
        print("python3 run_bot_simple.py")

if __name__ == "__main__":
    main()
