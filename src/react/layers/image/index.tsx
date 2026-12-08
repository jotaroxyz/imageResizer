import { Flex, Paper, Image as MantineImage, rem, Text } from '@mantine/core';
import {
  formatSize,
  getAspectRatio,
  getContainedSize,
  getOrientation,
} from '../../utils/image';
import { useFileState } from '../../state';
import { useIpc } from '../../hooks/useIpc';
import React from 'react';
import classes from "./Image.module.css";
import ResizeInputs from './ResizeInputs';

const ImageLayer: React.FC = () => {
  const [file, setFile] = useFileState();
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
  const [resolution, setResolution] = React.useState<{ width: number; height: number } | null>(null);
  const [path, setPath] = React.useState<string | null>(null);

  const containedSize = resolution
    ? getContainedSize(resolution.width, resolution.height, 200)
    : null;

  useIpc("react:send-image", (data) => {
    console.log("got image");

    const bytes = new Uint8Array(data.buffer); // copies into a fresh ArrayBuffer-backed Uint8Array
    const file = new File([bytes], data.name, { type: data.type });
    setFile(file);
    setPath(data.path);
  });

  React.useEffect(() => {
    if (!file) {
      setPreviewUrl(null);
      setResolution(null);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);

    const img = new Image();

    img.onload = () => {
      setResolution({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => {
      setResolution(null);
    };

    img.src = objectUrl;

    // Revoke the URL only when this file is replaced/cleared
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  if (file && resolution)
    return (
      <Flex
        w="100%"
        h="100%"

        justify="stretch"
        align="stretch"
        direction="column"
        gap={rem(24)}

        p={rem(24)}
      >
        <Flex
          w="100%"
          h={rem(200)}

          justify="space-between"
          align="stretch"
          direction="row"
          gap={rem(24)}
        >
          {(containedSize) && (
            <>
              {previewUrl && (
                <Flex
                  h={rem(200)}
                  w={rem(200)}
                  style={{ flexShrink: 0 }}
                  justify="center"
                  align="center"
                >
                  <MantineImage
                    w="auto" h="auto" mah={rem(200)} maw={rem(200)}
                    src={previewUrl} alt={file.name} radius="md" fit="contain"
                  />
                </Flex>
              )}
              <Paper
                h="100%"
                mih={rem(120)}
                p={rem(12)}
                shadow="xs"
                radius="md"
                className={classes.paper}
              >
                <Flex
                  h="100%"
                  w="auto"

                  direction="column"
                  justify="space-around"
                  align="stretch"
                >
                  <Text size="sm" fw={400} truncate>File name: {file.name}</Text>
                  <Text size="sm" fw={400} truncate>File path: {path}</Text>
                  <Text size="sm" fw={400}>File type: {file.type.replace("image/", "")}</Text>
                  <Text size="sm" fw={400}>Resolution: {resolution.width} &#120; {resolution.height}</Text>
                  <Text size="sm" fw={400}>Aspect ratio: {getAspectRatio(resolution.width, resolution.height)}</Text>
                  <Text size="sm" fw={400}>Orientation: {getOrientation(resolution.width, resolution.height)}</Text>
                  <Text size="sm" fw={400}>Size: {formatSize(file.size)}</Text>
                </Flex>
              </Paper>
            </>
          )}
        </Flex>
        <ResizeInputs originalWidth={resolution.width} originalHeight={resolution.height} />
      </Flex>
    );
  else
    return <h3>Loading data...</h3>
};

export default ImageLayer;