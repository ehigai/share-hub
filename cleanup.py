import os
import shutil

def clear_uploads():
    folder = './uploads'
    for filename in os.listdir(folder):
        file_path = os.path.join(folder, filename)
        try:
            if os.path.isfile(file_path) or os.path.is_link(file_path):
                os.unlink(file_path)
            elif os.path.isdir(file_path):
                shutil.rmtree(file_path)
        except Exception as e:
            print(f'Failed to delete {file_path}. Reason: {e}')
    print("🧹 Uploads folder is fresh and ready for the next session!")

if __name__ == "__main__":
    confirm = input("Are you sure you want to wipe all classroom files? (y/n): ")
    if confirm.lower() == 'y':
        clear_uploads()