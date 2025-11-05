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
import { Textarea } from '../ui/textarea';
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
  Globe,
  Mail,
  Settings,
  RefreshCw
} from 'lucide-react';
import { toast } from 'sonner';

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
  const [publicLink, setPublicLink] = useState('');
  const [generatingPublicLink, setGeneratingPublicLink] = useState(false);
  const [selectedTeamId, setSelectedTeamId] = useState('team-1');
  const [shareMessage, setShareMessage] = useState('');
  const [selectedShareType, setSelectedShareType] = useState('public');
  const [selectedPermissions, setSelectedPermissions] = useState('view');

  // New button handlers for ShareModal
  const shareViaEmail = () => {
    const subject = encodeURIComponent(`Check out: ${contentTitle}`);
    const link = generatedLink || `${window.location.origin}/${contentType}/${contentId}`;
    const body = encodeURIComponent(`I wanted to share this ${contentType} with you:\n\n"${contentTitle}"\n\n${shareMessage ? `Message: ${shareMessage}\n\n` : ''}Link: ${link}`);
    
    const emailUrl = `mailto:?subject=${subject}&body=${body}`;
    window.open(emailUrl);
    
    toast.success('Email sharing opened');
    console.log('Email sharing initiated');
  };

  const copyShareLink = async () => {
    const linkToCopy = generatedLink || `${window.location.origin}/${contentType}/${contentId}`;
    
    try {
      await navigator.clipboard.writeText(linkToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('Link copied to clipboard');
      console.log('Link copied:', linkToCopy);
    } catch (error) {
      console.error('Copy failed:', error);
      toast.error('Failed to copy link');
    }
  };

  const shareToTeam = async () => {
    if (!selectedTeamId) {
      toast.error('Please select a team');
      return;
    }

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const shareData = {
        resourceId: contentId,
        teamId: selectedTeamId,
        message: shareMessage,
        contentType,
        contentTitle
      };
      
      toast.success(`Shared with team successfully`);
      console.log('Team sharing completed:', shareData);
      onClose();
    } catch (error) {
      console.error('Team sharing failed:', error);
      toast.error('Failed to share with team');
    }
  };

  const generatePublicLink = async () => {
    setGeneratingPublicLink(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const publicId = `public_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const params = new URLSearchParams({
        access: shareSettings.access,
        exp: shareSettings.expiration,
        public: 'true'
      });
      
      const link = `${window.location.origin}/public/${contentType}/${publicId}?${params.toString()}`;
      setPublicLink(link);
      setGeneratedLink(link);
      setLinkGenerated(true);
      
      toast.success('Public link generated successfully');
      console.log('Public link generated:', link);
    } catch (error) {
      console.error('Public link generation failed:', error);
      toast.error('Failed to generate public link');
    } finally {
      setGeneratingPublicLink(false);
    }
  };

  const openPermissionSettings = () => {
    toast.success('Opening permission settings');
    console.log('Permission settings requested');
    // TODO: Open permission settings modal
  };

  const confirmShare = async () => {
    const shareData = {
      resourceId: contentId,
      shareType: selectedShareType,
      permissions: selectedPermissions,
      message: shareMessage,
      settings: shareSettings
    };
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      toast.success('Successfully shared');
      console.log('Share confirmed:', shareData);
      onClose();
    } catch (error) {
      console.error('Sharing failed:', error);
      toast.error('Failed to complete sharing');
    }
  };

  const openShareSettings = () => {
    toast.success('Opening share settings');
    console.log('Share settings requested');
    // TODO: Open share settings modal
  };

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

          <Separator />

          {/* Share Options */}
          <div className="space-y-4">
            <Label>Share Options</Label>
            
            {/* Message */}
            <div className="space-y-2">
              <Label htmlFor="share-message">Message (Optional)</Label>
              <Textarea
                id="share-message"
                placeholder="Add a message for recipients..."
                value={shareMessage}
                onChange={(e) => setShareMessage(e.target.value)}
                className="min-h-[60px]"
              />
            </div>

            {/* Team Selection */}
            <div className="space-y-2">
              <Label>Share with Team</Label>
              <div className="flex gap-2">
                <Select value={selectedTeamId} onValueChange={setSelectedTeamId}>
                  <SelectTrigger className="flex-1">
                    <SelectValue placeholder="Select team" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="team-1">Engineering Team</SelectItem>
                    <SelectItem value="team-2">Design Team</SelectItem>
                    <SelectItem value="team-3">Product Team</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" onClick={shareToTeam}>
                  <Users className="h-4 w-4 mr-2" />
                  Share to Team
                </Button>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={shareViaEmail} className="gap-2">
                <Mail className="h-4 w-4" />
                Share via Email
              </Button>
              <Button variant="outline" onClick={copyShareLink} className="gap-2">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                Copy Link
              </Button>
            </div>

            {/* Advanced Actions */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={generatePublicLink}
                disabled={generatingPublicLink}
                className="flex-1 gap-2"
              >
                {generatingPublicLink ? (
                  <RefreshCw className="h-4 w-4 animate-spin" />
                ) : (
                  <Globe className="h-4 w-4" />
                )}
                Generate Public Link
              </Button>
              <Button variant="outline" onClick={openPermissionSettings}>
                <Shield className="h-4 w-4" />
              </Button>
              <Button variant="outline" onClick={openShareSettings}>
                <Settings className="h-4 w-4" />
              </Button>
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
                  onClick={copyShareLink}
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
                  setPublicLink('');
                }}>
                  Reset
                </Button>
              )}
              {!linkGenerated && (
                <Button onClick={generateShareLink}>
                  <Link className="h-4 w-4 mr-2" />
                  Generate Link
                </Button>
              )}
              <Button onClick={confirmShare}>
                <Share className="h-4 w-4 mr-2" />
                Confirm Share
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}