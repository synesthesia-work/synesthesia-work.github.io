"""Compress native opaque PNG artwork: python3 scripts/compress-artwork.py SOURCE_DIR OUTPUT_DIR."""

import argparse
import hashlib
import json
from pathlib import Path

from PIL import Image


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    sources = sorted(args.source.glob('*.png'))
    if not sources:
        parser.error('No PNG artwork found in the source directory')
    args.output.mkdir(parents=True, exist_ok=True)
    manifest = []
    for source in sources:
        destination = args.output / (source.stem + '.jpg')
        with Image.open(source) as image:
            if 'A' in image.getbands() and image.getextrema()[-1] != (255, 255):
                raise ValueError(f'Artwork must be opaque: {source}')
            image.convert('RGB').save(
                destination, quality=94, subsampling=0, optimize=True,
                progressive=True, icc_profile=image.info.get('icc_profile', b''),
            )
        manifest.append({
            'source': source.name,
            'sourceSha256': hashlib.sha256(source.read_bytes()).hexdigest(),
            'file': destination.name,
            'sha256': hashlib.sha256(destination.read_bytes()).hexdigest(),
        })
    print(json.dumps(manifest, indent=2))


if __name__ == '__main__':
    main()
