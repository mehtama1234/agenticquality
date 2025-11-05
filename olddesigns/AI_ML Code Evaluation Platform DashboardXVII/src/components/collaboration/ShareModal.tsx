import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';
import { Alert, AlertDescription } from '../ui/alert';
import { 
  Share, 
  Copy, 
  Check, 
  Link, 
  Calendar, 
  Eye, 
  Edit, 
  Shield,
  Clock,
  Users,
  Globe
} from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  contentType: 'dashboard' | 'results' | 'patterns' | 'analysis';
  contentTitle: string;
  contentId?: string;
}

export function ShareModal({ isOpen, onClose, contentType, contentTitle, contentId }: ShareModalProps) {
  const [shareSettings, setShareSettings] = useState({
    access: 'read-only' as 'read-only' | 'interactive',
    expiration: '7-days' as '1-day' | '7-days' | '30-days' | 'never',
    requireAuth: false,
    allowComments: true,
    allowDownload: true
  });
  const [generatedLink, setGeneratedLink] = useState('');
  const [linkGenerated, setLinkGenerated] = useState(false);
  const [copied, setCopied] = useState(false);

  const generateShareLink = () => {
    // Generate a shareable link based on settings
    const baseUrl = window.location.origin;
    const shareId = `share_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const params = new URLSearchParams({
      access: shareSettings.access,
      exp: shareSettings.expiration,
      auth: shareSettings.requireAuth.toString(),
      comments: shareSettings.allowComments.toString(),
      download: shareSettings.allowDownload.toString()
    });
    
    const link = `${baseUrl}/shared/${contentType}/${shareId}?${params.toString()}`;
    setGeneratedLink(link);
    setLinkGenerated(true);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getExpirationLabel = (value: string) => {
    switch (value) {
      case '1-day': return '1 Day';
      case '7-days': return '7 Days';
      case '30-days': return '30 Days';
      case 'never': return 'Never';
      default: return value;
    }
  };

  const getContentIcon = () => {
    switch (contentType) {
      case 'dashboard': return <Globe className="h-4 w-4" />;
      case 'results': return <Eye className="h-4 w-4" />;
      case 'patterns': return <Share className="h-4 w-4" />;
      case 'analysis': return <Edit className="h-4 w-4" />;
      default: return <Link className="h-4 w-4" />;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Share className="h-5 w-5" />
            Share {contentType.charAt(0).toUpperCase() + contentType.slice(1)}
          </DialogTitle>
          <DialogDescription>
            Create a shareable link for "{contentTitle}"
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Content Info */}
          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            {getContentIcon()}
            <div>
              <p className="font-medium">{contentTitle}</p>
              <p className="text-sm text-muted-foreground">
                {contentType.charAt(0).toUpperCase() + contentType.slice(1)} • {contentId || 'Current View'}
              </p>
            </div>
          </div>

          {/* Access Level */}
          <div className="space-y-3">
            <Label>Access Level</Label>
            <RadioGroup 
              value={shareSettings.access} 
              onValueChange={(value) => setShareSettings({...shareSettings, access: value as any})}
              className="grid grid-cols-2 gap-4"
            >
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="read-only" id="read-only" />
                <div>
                  <Label htmlFor="read-only" className="flex items-center gap-2">
                    <Eye className="h-4 w-4" />
                    Read-Only
                  </Label>
                  <p className="text-xs text-muted-foreground">View content only</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 p-3 border rounded-lg">
                <RadioGroupItem value="interactive" id="interactive" />
                <div>
                  <Label htmlFor="interactive" className="flex items-center gap-2">
                    <Edit className="h-4 w-4" />
                    Interactive
                  </Label>
                  <p className="text-xs text-muted-foreground">Full interaction</p>
                </div>
              </div>
            </RadioGroup>
          </div>

          {/* Expiration */}
          <div className="space-y-2">
            <Label>Link Expiration</Label>
            <Select 
              value={shareSettings.expiration} 
              onValueChange={(value) => setShareSettings({...shareSettings, expiration: value as any})}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1-day">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    1 Day
                  </div>
                </SelectItem>
                <SelectItem value="7-days">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    7 Days
                  </div>
                </SelectItem>
                <SelectItem value="30-days">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    30 Days
                  </div>
                </SelectItem>
                <SelectItem value="never">
                  <div className="flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Never Expires
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator />

          {/* Additional Settings */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="require-auth">Require Authentication</Label>
                <p className="text-sm text-muted-foreground">Users must sign in to view</p>
              </div>
              <Switch
                id="require-auth"
                checked={shareSettings.requireAuth}
                onCheckedChange={(checked) => setShareSettings({...shareSettings, requireAuth: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="allow-comments">Allow Comments</Label>
                <p className="text-sm text-muted-foreground">Enable commenting on content</p>
              </div>
              <Switch
                id="allow-comments"
                checked={shareSettings.allowComments}
                onCheckedChange={(checked) => setShareSettings({...shareSettings, allowComments: checked})}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="allow-download">Allow Downloads</Label>
                <p className="text-sm text-muted-foreground">Users can export content</p>
              </div>
              <Switch
                id="allow-download"
                checked={shareSettings.allowDownload}
                onCheckedChange={(checked) => setShareSettings({...shareSettings, allowDownload: checked})}
              />
            </div>
          </div>

          {/* Generated Link */}
          {linkGenerated ? (
            <div className="space-y-3">
              <Label>Shareable Link</Label>
              <div className="flex gap-2">
                <Input 
                  value={generatedLink} 
                  readOnly 
                  className="font-mono text-sm"
                />
                <Button 
                  variant="outline" 
                  size="icon"
                  onClick={copyToClipboard}
                  className="shrink-0"
                >
                  {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <Alert>
                <Users className="h-4 w-4" />
                <AlertDescription>
                  Link will expire {shareSettings.expiration === 'never' ? 'never' : `in ${getExpirationLabel(shareSettings.expiration).toLowerCase()}`} • 
                  {shareSettings.access === 'read-only' ? ' Read-only access' : ' Interactive access'}
                  {shareSettings.requireAuth && ' • Authentication required'}
                </AlertDescription>
              </Alert>
            </div>
          ) : (
            <Alert>
              <Link className="h-4 w-4" />
              <AlertDescription>
                Click "Generate Link" to create a shareable URL with your selected settings.
              </AlertDescription>
            </Alert>
          )}

          {/* Actions */}
          <div className="flex justify-between gap-3">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <div className="flex gap-2">
              {linkGenerated && (
                <Button variant="outline" onClick={() => {
                  setLinkGenerated(false);
                  setGeneratedLink('');
                }}>
                  Reset
                </Button>
              )}
              <Button onClick={generateShareLink} disabled={linkGenerated}>
                <Link className="h-4 w-4 mr-2" />
                {linkGenerated ? 'Link Generated' : 'Generate Link'}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}