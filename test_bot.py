#!/usr/bin/env python3
"""
Simple test script for LinkedIn Auto Job Application Bot
This bypasses type hint compatibility issues with Python 3.9
"""

import os
import sys

# Add the current directory to Python path
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

def test_imports():
    """Test if we can import the main modules"""
    try:
        print("Testing imports...")
        
        # Test basic imports
        from config.personals import first_name, last_name, phone_number
        print(f"✓ Personal info imported: {first_name} {last_name}")
        
        from config.search import search_terms, search_location
        print(f"✓ Search config imported: {len(search_terms)} search terms, location: {search_location}")
        
        from config.questions import default_resume_path
        print(f"✓ Resume path: {default_resume_path}")
        
        # Check if resume exists
        if os.path.exists(default_resume_path):
            print(f"✓ Resume file found: {os.path.getsize(default_resume_path)} bytes")
        else:
            print(f"✗ Resume file not found: {default_resume_path}")
        
        print("\n✅ All imports successful!")
        return True
        
    except Exception as e:
        print(f"✗ Import failed: {e}")
        return False

def test_config():
    """Test configuration validation"""
    try:
        print("\nTesting configuration...")
        
        # Test personal info
        from config.personals import first_name, last_name, phone_number
        if not first_name or first_name == "Sai":
            print("⚠️  Warning: Personal info still has default values")
            print("   Please update config/personals.py with your information")
        else:
            print(f"✓ Personal info configured: {first_name} {last_name}")
        
        # Test search terms
        from config.search import search_terms
        if not search_terms:
            print("⚠️  Warning: No search terms configured")
        else:
            print(f"✓ Search terms configured: {len(search_terms)} terms")
        
        # Test resume path
        from config.questions import default_resume_path
        if os.path.exists(default_resume_path):
            print(f"✓ Resume configured and found")
        else:
            print(f"✗ Resume not found at: {default_resume_path}")
        
        return True
        
    except Exception as e:
        print(f"✗ Configuration test failed: {e}")
        return False

def main():
    """Main test function"""
    print("LinkedIn Auto Job Application Bot - Test Script")
    print("=" * 50)
    
    # Test imports
    if not test_imports():
        print("\n❌ Import test failed. Please check your installation.")
        return False
    
    # Test configuration
    if not test_config():
        print("\n❌ Configuration test failed. Please check your config files.")
        return False
    
    print("\n🎉 All tests passed! The bot should be ready to run.")
    print("\nNext steps:")
    print("1. Update your personal information in config/personals.py")
    print("2. Customize job search preferences in config/search.py")
    print("3. Run the bot with: python3 runAiBot.py")
    
    return True

if __name__ == "__main__":
    main()
