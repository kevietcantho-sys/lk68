'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { gameApi } from '@/lib/api';
import { FormDialog } from '@/components/ui';

interface VideoUrlDialogProps {
  round: { id: number; round_number: string; video_url?: string | null; [key: string]: unknown };
  onClose: () => void;
  onSuccess: () => void;
}

export function VideoUrlDialog({ round, onClose, onSuccess }: VideoUrlDialogProps) {
  const [videoUrl, setVideoUrl] = useState(round.video_url || '');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      await gameApi.setRoundVideoUrl({
        id: round.id,
        videoUrl: videoUrl.trim() || null,
      });
      toast.success('Video URL updated');
      onSuccess();
    } catch {
      toast.error('Failed to update video URL');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormDialog
      open
      onClose={onClose}
      onSubmit={handleSubmit}
      title={`Video URL — Round #${round.round_number}`}
      isLoading={isLoading}
    >
      <div>
        <label className="block text-sm font-medium mb-1">Video URL</label>
        <input
          type="url"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          className="w-full h-9 px-3 text-sm rounded border border-input bg-background"
          placeholder="https://..."
        />
        <p className="text-xs text-muted-foreground mt-1">Leave empty to remove video URL</p>
      </div>
    </FormDialog>
  );
}
