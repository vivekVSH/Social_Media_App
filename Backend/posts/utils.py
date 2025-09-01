import uuid
from socialconnect.supabase_client import supabase


def upload_post_image(image_file):
    """
    Upload post image to Supabase storage and return the public URL.
    """
    file_ext = image_file.name.split(".")[-1]
    file_name = f"posts/{uuid.uuid4()}.{file_ext}"

    # Upload to Supabase storage bucket "post-images"
    supabase.storage.from_("post-images").upload(file_name, image_file.read())

    # Generate public URL
    public_url = supabase.storage.from_("post-images").get_public_url(file_name)
    return public_url
